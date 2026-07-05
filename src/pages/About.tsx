import Hero from '../components/Hero';

export default function About() {
  return (
    <>
      <Hero
        title="About LLE"
        subtitle="Learn a Language by Living It — a free, open-source platform built around one simple idea."
      />

      <section className="section about-section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="mb-48">
            <h2 className="mb-16">What is LLE?</h2>
            <p className="mb-16" style={{ fontSize: '1.05rem' }}>
              LLE (Learn a Language by Living It) is a free, open-source language learning platform
              built around one simple idea: <strong>the best way to learn a language is by using
              it.</strong>
            </p>
            <p className="mb-16" style={{ fontSize: '1.05rem' }}>
              Instead of memorizing endless vocabulary lists or completing repetitive exercises,
              LLE encourages you to immerse yourself in the language. Hold conversations with an
              AI tutor, practise real-world scenarios, translate your favourite songs, and save
              anything useful as a flashcard without ever leaving the application.
            </p>
            <p style={{ fontSize: '1.05rem' }}>
              Everything is designed to reduce the friction of language learning. Rather than
              switching between translators, dictionaries, AI chatbots, pronunciation tools, and
              flashcard apps, LLE brings everything together in one place.
            </p>
          </div>

          <div className="mb-48">
            <h2 className="mb-16">Technology</h2>
            <p className="mb-16" style={{ fontSize: '1.05rem' }}>
              LLE is built using modern technologies with an AI provider abstraction that supports
              multiple backends:
            </p>
            <div className="tech-stack">
              <span className="tech-tag">ASP.NET Core</span>
              <span className="tech-tag">C#</span>
              <span className="tech-tag">TypeScript</span>
              <span className="tech-tag">OpenAI</span>
              <span className="tech-tag">Ollama</span>
              <span className="tech-tag">Mistral</span>
            </div>
          </div>

          <div className="mb-48">
            <h2 className="mb-16">Contributing</h2>
            <p className="mb-16" style={{ fontSize: '1.05rem' }}>
              Contributions are always welcome. Whether you'd like to report a bug, improve
              documentation, suggest a feature, or submit code, feel free to open an issue or
              create a pull request.
            </p>
            <a
              href="https://github.com/A-Wire-to/language-learning-platform-server"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View on GitHub →
            </a>
          </div>

          <div>
            <h2 className="mb-16">License</h2>
            <p style={{ fontSize: '1.05rem' }}>
              LLE is released under the project's license. See the repository for full license
              details.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
