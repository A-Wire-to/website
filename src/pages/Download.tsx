import Hero from '../components/Hero';
import DownloadCard from '../components/DownloadCard';
import releases from '../data/releases.json';

export default function Download() {
  const latest = releases.versions[releases.latest as keyof typeof releases.versions];

  const osConfigs = [
    {
      os: 'Windows',
      icon: '🪟',
      label: 'Windows',
      key: 'windows' as const,
    },
    {
      os: 'Linux x64',
      icon: '🐧',
      label: 'Linux x64',
      key: 'linux-x64' as const,
    },
    {
      os: 'Linux ARM64',
      icon: '🐧',
      label: 'Linux ARM64',
      key: 'linux-arm64' as const,
    },
  ];

  return (
    <>
      <Hero
        title="Download LLE"
        subtitle={`Latest release: ${latest.name} (${latest.date}). Free and open source — no subscriptions, no premium tiers.`}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Choose your platform</h2>
            <p>
              Download the installer for your operating system. Run the exe on Windows, or extract
              the zip on Linux and run.
            </p>
          </div>

          <div className="grid grid-3">
            {osConfigs.map(({ os, icon, label, key }) => {
              const asset = latest.assets[key];
              return (
                <DownloadCard
                  key={key}
                  os={os}
                  icon={icon}
                  label={label}
                  url={asset.url}
                  filename={asset.filename}
                  size={asset.size}
                />
              );
            })}
          </div>

          <div className="text-center mt-48">
            <h3 className="mb-16">How to install</h3>
            <div
              className="card mx-auto"
              style={{ maxWidth: 600, textAlign: 'left', padding: '32px 40px' }}
            >
              <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Windows:</strong> Download and
                run the <code>.exe</code> installer. The installer will fetch all dependencies and
                set up the application.
              </p>
              <p style={{ color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Linux:</strong> Download the{' '}
                <code>.zip</code> file, extract it, and run the executable. The installer will
                handle dependencies automatically.
              </p>
            </div>
          </div>

          <div className="text-center mt-48">
            <a
              href="https://github.com/A-Wire-to/installer/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View all releases on GitHub →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
