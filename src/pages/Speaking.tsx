import { Mic } from 'lucide-react'

export default function Speaking() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div className="quiz-container">
        <div className="quiz-icon" style={{ color: 'var(--accent)' }}>
          <Mic size={64} style={{ margin: '0 auto', marginBottom: '1rem' }} />
        </div>
        <h2 className="quiz-title">Speaking Practice</h2>
        <p className="quiz-desc">Enhance your pronunciation and fluency with interactive speaking exercises. Coming soon!</p>
        <button className="btn-action btn-primary" style={{ margin: '1rem auto 0', width: '12rem' }}>
          Start Speaking
        </button>
      </div>
    </div>
  )
}
