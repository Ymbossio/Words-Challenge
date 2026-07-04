import { Headphones } from 'lucide-react'

export default function Listening() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div className="quiz-container">
        <div className="quiz-icon">
          <Headphones size={64} style={{ margin: '0 auto', marginBottom: '1rem', color: '#60a5fa' }} />
        </div>
        <h2 className="quiz-title">Listening Comprehension</h2>
        <p className="quiz-desc">Train your ear with real-world audio conversations and dictation tasks. Coming soon!</p>
        <button className="btn-action btn-primary" style={{ margin: '1rem auto 0', width: '12rem', background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
          Start Listening
        </button>
      </div>
    </div>
  )
}
