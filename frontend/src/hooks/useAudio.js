import { useCallback, useRef, useState } from "react";
export const useAudio = () => {
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);
    const [isRecording, setIsRecording] = useState(false);
    const [audioURL, setAudioURL] = useState(null);
    const startRecording = useCallback(async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        recorder.onstart = () => {
            audioChunksRef.current = [];
            setIsRecording(true);
        };
        recorder.ondataavailable = (event) => {
            audioChunksRef.current.push(event.data);
        };
        recorder.onstop = () => {
            const blob = new Blob(audioChunksRef.current, { type: "audio/wav" });
            setAudioURL(URL.createObjectURL(blob));
            setIsRecording(false);
            stream.getTracks().forEach((track) => track.stop());
        };
        recorder.start();
    }, []);
    const stopRecording = useCallback(() => {
        mediaRecorderRef.current?.stop();
    }, []);
    const getAudioData = useCallback(() => {
        return audioChunksRef.current.length
            ? new Blob(audioChunksRef.current, { type: "audio/wav" })
            : null;
    }, []);
    const resetRecording = useCallback(() => {
        audioChunksRef.current = [];
        setAudioURL(null);
        setIsRecording(false);
    }, []);
    return { isRecording, audioURL, startRecording, stopRecording, getAudioData, resetRecording };
};
