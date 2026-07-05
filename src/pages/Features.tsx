import Hero from '../components/Hero';

const features = [
  {
    id: 'ai-tutor',
    icon: '🤖',
    title: 'AI Tutor',
    description:
      'Your AI tutor is always available to answer questions, explain grammar, translate phrases, generate pronunciation, and help you understand why native speakers say things the way they do.',
    points: [
      'Ask questions about grammar, vocabulary, and usage',
      'Get real-time pronunciation guidance',
      'Understand cultural context and idioms',
      'Adapts to your current proficiency level',
      'Hold full conversations to practice naturally',
    ],
  },
  {
    id: 'ai-messenger',
    icon: '💬',
    title: 'AI Messenger',
    description:
      'Practice with a collection of AI characters, each with their own personality, interests, and way of speaking. The focus is on helping you become comfortable communicating in your target language through realistic interactions.',
    points: [
      'Chat with characters who have unique personalities',
      'Practice casual and formal conversation styles',
      'Get recommendations and discuss hobbies',
      'Build confidence through low-pressure interactions',
      'Realistic dialogue that mirrors native speech',
    ],
  },
  {
    id: 'song-translation',
    icon: '🎵',
    title: 'Song Translation',
    description:
      'Music is one of the most enjoyable ways to learn a language. Paste in your favourite lyrics and LLE will translate each line, generate pronunciation, and explain idioms, slang, and cultural references that are often lost in literal translations.',
    points: [
      'Line-by-line translation with context',
      'Automatic pronunciation generation',
      'Explanations of idioms and slang',
      'Cultural references explained',
      'Save new vocabulary directly from lyrics',
    ],
  },
  {
    id: 'smart-flashcards',
    icon: '🧠',
    title: 'Smart Flashcards',
    description:
      'Whenever you discover a useful word or phrase, save it instantly with a single click. Flashcards are integrated throughout the application, making it easy to build vocabulary naturally as you learn instead of maintaining separate study lists.',
    points: [
      'One-click saving from anywhere in the app',
      'Spaced repetition focuses on words you struggle with',
      'Integrated throughout — no separate study lists',
      'Review efficiently by prioritizing weak areas',
      'Build vocabulary naturally as you explore',
    ],
  },
];

export default function Features() {
  return (
    <>
      <Hero
        title={<>Features</>}
        subtitle="Everything you need to learn a language, brought together in one free, open-source platform."
      />

      <section className="section">
        <div className="container">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              id={feature.id}
              className={`feature-detail ${index % 2 !== 0 ? 'feature-detail-reverse' : ''}`}
              style={{ scrollMarginTop: '100px' }}
            >
              <div className="feature-detail-content">
                <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <ul>
                  {feature.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="feature-detail-image">
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, rgba(124,58,237,0.05), rgba(6,182,212,0.05))',
                    fontSize: '4rem',
                  }}
                >
                  {feature.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
