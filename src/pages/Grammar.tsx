import { useState, useMemo, useEffect } from 'react'
import { Mic, MicOff, ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import GRAMMAR_DATA from '../data/grammar.json'
import { startRecognition, stopRecognition } from '../lib/speechApi'

const tenses = {
  present_simple: "Present Simple",
  present_continuous: "Present Continuous",
  present_perfect: "Present Perfect",
  past_simple: "Past Simple"
};

type TenseKey = keyof typeof tenses;
type Status = 'idle' | 'listening' | 'success' | 'error';

export default function Grammar() {
  const [activeTense, setActiveTense] = useState<TenseKey>('present_simple')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [status, setStatus] = useState<Status>('idle')

  // Get sentences based on selected tense and randomize them
  const currentSentences = useMemo(() => {
    let sentences = [...(GRAMMAR_DATA[activeTense as keyof typeof GRAMMAR_DATA] || [])];
    sentences.sort(() => Math.random() - 0.5);
    return sentences;
  }, [activeTense]);

  const actualIndex = currentSentences.length > 0 ? cardIndex % currentSentences.length : 0;
  const sentence = currentSentences[actualIndex];

  // Reset states when sentence changes
  useEffect(() => {
    setTranscript("")
    setStatus('idle')
    setFlipped(false)
    if (isListening) {
      stopRecognition()
      setIsListening(false)
    }
  }, [cardIndex, activeTense])

  const nextSentence = () => {
    setCardIndex(i => i + 1)
  }

  const handleTenseChange = (tense: TenseKey) => {
    setActiveTense(tense);
    setCardIndex(0);
  }

  const normalizeText = (text: string) => {
    return text.toLowerCase().replace(/[.,?!¿¡"']/g, '').trim();
  }

  const toggleListening = () => {
    if (isListening) {
      stopRecognition()
      setIsListening(false)
      return
    }

    setTranscript("")
    setStatus('listening')
    setIsListening(true)

    startRecognition(
      (text, isFinal) => {
        setTranscript(text)
        if (isFinal) {
          setIsListening(false)
          
          // Validate
          const expected = normalizeText(sentence.english);
          const spoken = normalizeText(text);
          
          if (spoken === expected || spoken.includes(expected) || expected.includes(spoken)) {
            setStatus('success')
          } else {
            setStatus('error')
          }
        }
      },
      () => {
        setIsListening(false)
        // If it ended and we are still in listening state (no final result)
        setStatus(prev => prev === 'listening' ? 'idle' : prev)
      },
      (err) => {
        console.error("Speech Recognition Error:", err)
        setIsListening(false)
        setStatus('error')
      }
    )
  }

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Tense filter */}
      <div className="categories-filter" style={{ width: '100%', maxWidth: '56rem', display: 'flex', gap: '1rem', marginBottom: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {(Object.entries(tenses) as [TenseKey, string][]).map(([key, label]) => (
          <button 
            key={key} 
            onClick={() => handleTenseChange(key)}
            className={`category-btn ${activeTense === key ? 'active' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      {currentSentences.length > 0 && sentence ? (
        <div style={{ width: '100%', maxWidth: '32rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Flashcard */}
          <div
            className={`flashcard-wrapper ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped(f => !f)}
            style={{ margin: '0 auto', width: '100%' }}
          >
            <div className="flashcard-inner">
              {/* Front */}
              <div className="flashcard-face flashcard-front">
                <span className="badge-speech" style={{ marginBottom: '1rem', display: 'inline-block' }}>{tenses[activeTense]}</span>
                <p className="label-text">Translate to English</p>
                <h2 className="word-spanish" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{sentence.spanish}</h2>
                <p className="hint-text">Click to reveal IPA</p>
              </div>

              {/* Back */}
              <div className="flashcard-back flashcard-back">
                <p className="label-text">IPA Transcription</p>
                <h2 className="word-ipa" style={{ fontSize: '1.5rem', margin: '1rem 0' }}>{(sentence as any).ipa || "IPA not available"}</h2>
                <p className="label-text">English</p>
                <p className="word-example" style={{ fontSize: '1.25rem', borderLeft: 'none', paddingLeft: 0, marginTop: '0.5rem' }}>"{sentence.english}"</p>
              </div>
            </div>
          </div>
          
          {/* Practice Controls */}
          <div className="quiz-container" style={{ padding: '1.5rem' }}>
            {/* Microphone Button */}
            <button 
              onClick={toggleListening}
              className={`btn-action ${isListening ? 'btn-secondary' : 'btn-primary'}`} 
              style={{ 
                margin: '0 auto', 
                width: '100%', 
                maxWidth: '16rem', 
                borderRadius: '2rem',
                background: isListening ? 'rgba(239, 68, 68, 0.2)' : undefined,
                borderColor: isListening ? 'rgba(239, 68, 68, 0.5)' : undefined,
                color: isListening ? '#fca5a5' : '#fff'
              }}
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              {isListening ? 'Stop Listening...' : 'Speak Translation'}
            </button>

            {/* Live Transcript & Feedback */}
            <div style={{ marginTop: '1.5rem', minHeight: '4rem' }}>
              {status === 'listening' && (
                <p style={{ fontStyle: 'italic', color: 'rgba(255, 255, 255, 0.6)' }}>
                  {transcript || "Listening..."}
                </p>
              )}
              
              {status === 'success' && (
                <div style={{ color: 'var(--success)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                    <CheckCircle2 size={24} /> Perfect!
                  </div>
                  <p style={{ fontStyle: 'italic' }}>"{sentence.english}"</p>
                </div>
              )}

              {status === 'error' && (
                <div style={{ color: 'var(--danger)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                    <XCircle size={24} /> Try again
                  </div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem' }}>You said: "{transcript}"</p>
                  <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    Hint: {sentence.english}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="actions-container" style={{ margin: '0 auto' }}>
            <button 
              onClick={nextSentence} 
              className="btn-action btn-secondary"
              style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#fff' }}
            >
              Skip <ArrowRight size={18} style={{ color: '#fff' }} />
            </button>
            {status === 'success' && (
              <button onClick={nextSentence} className="btn-action btn-primary">
                Next <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-white/50 mt-10">No sentences found in this section.</div>
      )}
    </div>
  )
}
