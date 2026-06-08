import json
from typing import Dict, List, Optional

from openai import OpenAI

from app.config import settings


class AIService:
    def __init__(self):
        self.model = settings.OPENAI_MODEL
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY) if settings.OPENAI_API_KEY else None

    async def parse_resume_content(self, resume_text: str) -> Dict:
        prompt = f"""
        Analyze the following resume and extract key information:

        Resume:
        {resume_text}

        Please provide:
        1. List of skills
        2. Years of experience
        3. Suggested target roles
        4. Key projects
        5. Educational background

        Return as JSON with keys: skills, years_of_experience, target_roles, projects, education, full_content
        """
        try:
            response = await self._call_openai(prompt)
            json_str = response.split("```json")[1].split("```")[0].strip() if "```json" in response else response
            return json.loads(json_str)
        except Exception:
            return {
                "skills": self._extract_resume_keywords(resume_text),
                "years_of_experience": 0,
                "target_roles": [],
                "projects": [],
                "education": [],
                "full_content": {"raw_text": resume_text[:6000]},
            }

    async def generate_interview_questions(
        self,
        job_role: str,
        skills: List[str],
        experience_years: int,
        num_questions: int = 5,
        resume_context: Optional[Dict] = None,
    ) -> List[Dict]:
        skills_str = ", ".join(skills)
        resume_context_json = json.dumps(resume_context or {}, ensure_ascii=True)
        prompt = f"""
        Generate {num_questions} interview questions for a {job_role} interview.
        Candidate Profile:
        - Target Role: {job_role}
        - Years of Experience: {experience_years}
        - Key Skills: {skills_str}
        - Resume Context: {resume_context_json}

        Rules:
        - Every question must be tailored to the candidate's resume and the requested role.
        - Use the candidate's actual skills, projects, domain background, and target roles when available.
        - Ask a balanced mix of technical, behavioral, scenario-based, and role-fit questions.
        - Prefer concrete questions over generic ones.

        Return as JSON array of objects with:
        - question_text
        - category
        - difficulty_level
        - expected_points.
        """
        try:
            response = await self._call_openai(prompt)
            json_str = response.split("```json")[1].split("```")[0].strip() if "```json" in response else response
            return json.loads(json_str)
        except Exception:
            return self._generate_default_questions(job_role, skills, resume_context, num_questions)

    async def evaluate_answer(self, question: str, answer: str, job_role: str, expected_points: List[str] | None = None) -> Dict:
        expected_str = ""
        if expected_points:
            expected_str = "\n".join(f"- {point}" for point in expected_points)
        prompt = f"""
        Evaluate this interview answer.
        Job Role: {job_role}
        Question: {question}
        Answer: {answer}
        Expected Points:
        {expected_str}
        Return JSON with overall_score, communication_quality_score, technical_correctness_score, confidence_level,
        strengths, improvements_needed, detailed_feedback, is_satisfactory.
        """
        try:
            response = await self._call_openai(prompt)
            json_str = response.split("```json")[1].split("```")[0].strip() if "```json" in response else response
            return json.loads(json_str)
        except Exception:
            return self._generate_default_evaluation()

    async def generate_performance_report(self, interview_data: Dict, evaluations: List[Dict]) -> Dict:
        prompt = f"""
        Based on the following interview data, return JSON with top_strengths, areas_for_improvement,
        role_specific_recommendations, next_steps, confidence_level.
        Interview Data: {json.dumps(interview_data)}
        Evaluations: {json.dumps(evaluations)}
        """
        try:
            response = await self._call_openai(prompt)
            json_str = response.split("```json")[1].split("```")[0].strip() if "```json" in response else response
            return json.loads(json_str)
        except Exception:
            return self._generate_default_report()

    async def _call_openai(self, prompt: str) -> str:
        if self.client is None:
            raise RuntimeError("OPENAI_API_KEY is not configured")
        response = self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": "You are an expert interview evaluator and content generator."},
                {"role": "user", "content": prompt},
            ],
            temperature=0.7,
            max_tokens=2000,
        )
        return response.choices[0].message.content or ""

    def _generate_default_questions(
        self,
        job_role: str,
        skills: List[str],
        resume_context: Optional[Dict],
        num_questions: int,
    ) -> List[Dict]:
        projects = resume_context.get("projects", []) if isinstance(resume_context, dict) else []
        target_roles = resume_context.get("target_roles", []) if isinstance(resume_context, dict) else []
        top_skill = skills[0] if skills else "your core technical stack"
        role_hint = target_roles[0] if target_roles else job_role
        defaults = [
            {
                "question_text": f"Walk me through the experience on your resume that best prepares you for a {job_role} role.",
                "category": "behavioral",
                "difficulty_level": "easy",
                "expected_points": [],
            },
            {
                "question_text": f"Your resume highlights {top_skill}. How would you apply it in this {job_role} position?",
                "category": "technical",
                "difficulty_level": "medium",
                "expected_points": [],
            },
            {
                "question_text": f"Tell me about a project from your resume that best demonstrates your fit for {role_hint}.",
                "category": "project-deep-dive",
                "difficulty_level": "medium",
                "expected_points": projects[:3] if isinstance(projects, list) else [],
            },
            {
                "question_text": f"If you joined as a {job_role}, how would your past resume experience help you solve role-specific challenges in the first 90 days?",
                "category": "scenario",
                "difficulty_level": "hard",
                "expected_points": [],
            },
        ]
        questions: List[Dict] = []
        for idx in range(num_questions):
            source = defaults[idx % len(defaults)]
            questions.append({**source, "id": idx + 1})
        return questions

    def _extract_resume_keywords(self, resume_text: str) -> List[str]:
        common_keywords = [
            "python",
            "fastapi",
            "django",
            "flask",
            "react",
            "typescript",
            "javascript",
            "sql",
            "postgresql",
            "mysql",
            "redis",
            "docker",
            "aws",
            "azure",
            "machine learning",
            "data analysis",
            "rest api",
            "microservices",
        ]
        lowered = resume_text.lower()
        return [keyword for keyword in common_keywords if keyword in lowered]

    def _generate_default_evaluation(self) -> Dict:
        return {
            "overall_score": 70,
            "communication_quality_score": 75,
            "technical_correctness_score": 65,
            "confidence_level": "medium",
            "strengths": ["Clear communication"],
            "improvements_needed": ["Add more technical depth"],
            "detailed_feedback": "Good attempt with room for improvement.",
            "is_satisfactory": True,
        }

    def _generate_default_report(self) -> Dict:
        return {
            "top_strengths": ["Communication", "Problem solving"],
            "areas_for_improvement": ["Technical depth", "Speed"],
            "role_specific_recommendations": "Practice more coding problems",
            "next_steps": ["Review fundamentals"],
            "confidence_level": "medium",
        }
