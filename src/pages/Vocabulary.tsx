import { useState, useMemo } from 'react'
import { Volume2, ArrowRight } from 'lucide-react'
import WORD_CARDSLevel from '../data/vocabulary.json'
import { speak } from '../lib/speechApi';

const sections = {
  all: "Random Mix",
  verbs: "Verbs",
  nouns: "Nouns",
  adjectives_adverbs: "Adjectives & Adverbs",
  time_weather_location: "Time & Weather",
  greetings_and_farewells: "Greetings",
  survival_and_politeness: "Politeness",
  basic_questions: "Questions"
};

type SectionKey = keyof typeof sections;
type Tab = 'flashcards' | 'quiz' | 'chat'

export default function Vocabulary() {
  const [tab, setTab] = useState<Tab>('flashcards')
  const [activeSection, setActiveSection] = useState<SectionKey>('all')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  // Get words based on selected section
  const currentWords = useMemo(() => {
    let words = [];
    if (activeSection === 'all') {
      // Combine all sections and shuffle them
      words = Object.values(WORD_CARDSLevel).flat();
      words.sort(() => Math.random() - 0.5);
    } else {
      words = WORD_CARDSLevel[activeSection as keyof typeof WORD_CARDSLevel] || [];
    }
    
    return words.map(word => ({
      id: word.id,
      spanish: word.spanish,
      english: word.english,
      ipa: word.ipa,
      part_of_speech: (word as any).part_of_speech || 'phrase'
    }));
  }, [activeSection]);

  const actualIndex = cardIndex % currentWords.length;
  const card = currentWords[actualIndex];

  const nextCard = () => {
    setFlipped(false)
    setTimeout(() => setCardIndex(i => i + 1), 150)
  }

  const speakWord = () => {
    if (card) speak(card.english) 
  }

  const handleSectionChange = (section: SectionKey) => {
    setActiveSection(section);
    setCardIndex(0);
    setFlipped(false);
  }

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '56rem', display: 'flex', gap: '1rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
        <button 
          onClick={() => setTab('flashcards')} 
          className={`tab-btn ${tab === 'flashcards' ? 'active' : ''}`}
        >
          Flashcards
        </button>
        <button 
          onClick={() => setTab('quiz')} 
          className={`tab-btn ${tab === 'quiz' ? 'active' : ''}`}
        >
          Quiz
        </button>
        <button 
          onClick={() => setTab('chat')} 
          className={`tab-btn ${tab === 'chat' ? 'active' : ''}`}
        >
          Chat
        </button>
      </div>

      {tab === 'flashcards' && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Section filter */}
          <div className="categories-filter">
            {(Object.entries(sections) as [SectionKey, string][]).map(([key, label]) => (
              <button 
                key={key} 
                onClick={() => handleSectionChange(key)}
                className={`category-btn ${activeSection === key ? 'active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>

          {currentWords.length > 0 ? (
            <>
              {/* Flashcard */}
              <div
                className={`flashcard-wrapper ${flipped ? 'flipped' : ''}`}
                onClick={() => setFlipped(f => !f)}
              >
                <div className="flashcard-inner">
                  {/* Front */}
                  <div className="flashcard-face flashcard-front">
                    <span className="badge-speech">{card.part_of_speech}</span>
                    <h2 className="word-english">{card.spanish}</h2>
                    <p className="hint-text">Click to reveal definition</p>
                  </div>

                  {/* Back */}
                  <div className="flashcard-back flashcard-back">
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <p className="label-text">Definition</p>
                      <p className="word-spanish">{card.spanish}</p>
                      <p className="label-text">English</p>
                      <p className="word-example">"{card.english}"</p>
                      <p className="label-text">IPA</p>
                      <p className="word-example">"{card.ipa}"</p>
                    </div>
                       <button onClick={e => { e.stopPropagation(); speakWord() }} className="btn-listen">
                      <Volume2 size={16} /> Listen
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="actions-container">
                <button onClick={() => { setFlipped(false); nextCard() }} className="btn-action btn-primary">
                  <ArrowRight size={18} /> Next
                </button>
              </div>
            </>
          ) : (
            <div className="text-white/50 mt-10">No words found in this section.</div>
          )}
        </div>
      )}

      {tab === 'quiz' && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="quiz-container">
            <div className="quiz-icon">🎯</div>
            <h2 className="quiz-title">Vocabulary Quiz</h2>
            <p className="quiz-desc">Switch to Chat mode and ask the tutor to quiz you on vocabulary!</p>
            <button onClick={() => setTab('chat')} className="btn-action btn-primary" style={{ maxWidth: '200px', margin: '0 auto' }}>
              Go to Chat Quiz <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
      
      {tab === 'chat' && (
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div className="quiz-container">
            <div className="quiz-icon">💬</div>
            <h2 className="quiz-title">Chat Tutor</h2>
            <p className="quiz-desc">Chat feature is coming soon!</p>
          </div>
        </div>
      )}
    </div>
  )
}
