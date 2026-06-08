import os

from openai import OpenAI

from app.config import settings


class SpeechService:
    def __init__(self):
        self.model = settings.WHISPER_MODEL
        self.sample_rate = settings.AUDIO_SAMPLE_RATE
        self.client = OpenAI(api_key=settings.OPENAI_API_KEY) if settings.OPENAI_API_KEY else None

    async def transcribe_audio(self, audio_file_path: str) -> str:
        if self.client is None:
            raise RuntimeError("OPENAI_API_KEY is not configured")
        with open(audio_file_path, "rb") as audio_file:
            transcript = self.client.audio.transcriptions.create(
                model=self.model,
                file=audio_file,
                language="en",
            )
        return transcript.text

    async def validate_audio_file(self, file_path: str) -> bool:
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"Audio file not found: {file_path}")
        if os.path.getsize(file_path) > 25 * 1024 * 1024:
            raise ValueError("Audio file too large")
        return True

    def save_audio_file(self, audio_data: bytes, user_id: int, interview_id: int, question_number: int) -> str:
        audio_dir = os.path.join(settings.UPLOAD_DIR, f"interviews/{user_id}")
        os.makedirs(audio_dir, exist_ok=True)
        file_path = os.path.join(audio_dir, f"interview_{interview_id}_q{question_number}.wav")
        with open(file_path, "wb") as file:
            file.write(audio_data)
        return file_path

    async def process_voice_response(self, audio_file_path: str) -> str:
        await self.validate_audio_file(audio_file_path)
        return await self.transcribe_audio(audio_file_path)
