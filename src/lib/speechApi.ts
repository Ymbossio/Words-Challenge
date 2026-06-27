// Web Speech API helpers for TTS and STT

export function speak(word: string) {
  const utterance = new SpeechSynthesisUtterance(word);

  utterance.lang = "en-US";
  utterance.rate = 0.8;
  utterance.pitch = 1;

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
let recognition: SpeechRecognition | null = null

export function startRecognition(
  onResult: (transcript: string, isFinal: boolean) => void,
  onEnd: () => void,
  onError: (error: string) => void
): () => void {
  const SR = (window as unknown as Record<string, unknown>).SpeechRecognition as typeof SpeechRecognition | undefined
      ?? (window as unknown as Record<string, unknown>).webkitSpeechRecognition as typeof SpeechRecognition | undefined
  
  if (!SR) {
    onError('Speech recognition not supported in this browser. Try Chrome or Edge.')
    return () => {}
  }

  recognition = new SR()
  recognition.lang = 'en-US'
  recognition.interimResults = true
  recognition.maxAlternatives = 1
  recognition.continuous = false

  recognition.onresult = (event) => {
    const result = event.results[event.results.length - 1]
    const transcript = result[0].transcript
    const isFinal = result.isFinal
    onResult(transcript, isFinal)
  }

  recognition.onend = () => {
    recognition = null
    onEnd()
  }

  recognition.onerror = (event) => {
    onError(event.error)
    recognition = null
    onEnd()
  }

  recognition.start()

  return () => {
    recognition?.stop()
    recognition = null
  }
}

export function stopRecognition(): void {
  recognition?.stop()
  recognition = null
}

export function isSpeechSynthesisSupported(): boolean {
  return 'speechSynthesis' in window
}

export function isSpeechRecognitionSupported(): boolean {
  return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
}
