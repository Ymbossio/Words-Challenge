import { useState, useEffect } from 'react'
import { Mic, MicOff, ArrowLeft, ArrowRight, CheckCircle2, XCircle, Volume2 } from 'lucide-react'
import IPA_DATA from '../data/ipa.json'
import { speak, startRecognition, stopRecognition } from '../lib/speechApi'
import './IPA.css'

type IPASound = typeof IPA_DATA[0]
type Status = 'idle' | 'listening' | 'success' | 'error'

export default function IPA() {
  const [selectedSound, setSelectedSound] = useState<IPASound | null>(null)
  const [wordIndex, setWordIndex] = useState(0)
  
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [status, setStatus] = useState<Status>('idle')

  const vowels = IPA_DATA.filter(s => s.type.startsWith('vowel') || s.type === 'diphthong')
  const consonants = IPA_DATA.filter(s => s.type.startsWith('consonant'))

  const currentWord = selectedSound ? selectedSound.words[wordIndex % selectedSound.words.length] : ""

  useEffect(() => {
    setTranscript("")
    setStatus('idle')
    if (isListening) {
      stopRecognition()
      setIsListening(false)
    }
  }, [selectedSound, wordIndex])

  const handleSelectSound = (sound: IPASound) => {
    setSelectedSound(sound)
    setWordIndex(0)
  }

  const handleBack = () => {
    setSelectedSound(null)
  }

  const nextWord = () => {
    setWordIndex(i => i + 1)
  }

  const normalizeText = (text: string) => {
    return text.toLowerCase().replace(/[.,?!¿¡"']/g, '').trim()
  }

  const speakWord = () => {
    if (selectedSound) speak(selectedSound.symbol) 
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
          
          const expected = normalizeText(currentWord)
          const spoken = normalizeText(text)
          
          // Basic validation checking if the expected word is in the transcript
          if (spoken === expected || spoken.includes(expected)) {
            setStatus('success')
          } else {
            setStatus('error')
          }
        }
      },
      () => {
        setIsListening(false)
        setStatus(prev => prev === 'listening' ? 'idle' : prev)
      },
      (err) => {
        console.error("Speech Recognition Error:", err)
        setIsListening(false)
        setStatus('error')
      }
    )
  }

  if (selectedSound) {
    return (
      <div className="ipa-container">
        <div style={{ width: '100%', maxWidth: '32rem' }}>
          <button className="back-btn" onClick={handleBack}>
            <ArrowLeft size={16} /> Back to IPA Chart
          </button>
          
          <div className="quiz-container" style={{ padding: '2rem' }}>
            <button onClick={e => { e.stopPropagation(); speakWord() }} className="btn-listen">
                <Volume2 size={16} /> Listen
            </button>
            <span className={`badge-speech type-${selectedSound.type}`} style={{ marginLeft: '1rem', display: 'inline-block', fontSize: '1.25rem', padding: '0.25rem 1rem' }}>
              /{selectedSound.symbol}/
            </span>
            <p className="label-text">Read the word out loud</p>
            <h2 className="word-english" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{currentWord}</h2>
            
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
              {isListening ? 'Stop Listening...' : 'Speak Word'}
            </button>

            <div style={{ marginTop: '2rem', minHeight: '4rem' }}>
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
                </div>
              )}

              {status === 'error' && (
                <div style={{ color: 'var(--danger)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                    <XCircle size={24} /> Try again
                  </div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.875rem' }}>I heard: "{transcript}"</p>
                </div>
              )}
            </div>
          </div>

          <div className="actions-container" style={{ margin: '1.5rem auto 0' }}>
            <button 
              onClick={nextWord} 
              className="btn-action btn-secondary"
              style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#fff' }}
            >
              Skip <ArrowRight size={18} style={{ color: '#fff' }} />
            </button>
            {status === 'success' && (
              <button onClick={nextWord} className="btn-action btn-primary">
                Next <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="ipa-container">
      <div className="ipa-chart">
        <div className="ipa-section">
          <h3>Vowels & Diphthongs</h3>
          <div className="ipa-grid">
            {vowels.map(sound => (
              <div 
                key={sound.symbol} 
                className={`ipa-tile type-${sound.type}`}
                onClick={() => handleSelectSound(sound)}
              >
                <span className="ipa-symbol">{sound.symbol}</span>
                <span className="ipa-example">{sound.example}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ipa-section">
          <h3>Consonants</h3>
          <div className="ipa-grid">
            {consonants.map(sound => (
              <div 
                key={sound.symbol} 
                className={`ipa-tile type-${sound.type}`}
                onClick={() => handleSelectSound(sound)}
              >
                <span className="ipa-symbol">{sound.symbol}</span>
                <span className="ipa-example">{sound.example}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
