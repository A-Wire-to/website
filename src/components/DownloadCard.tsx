interface DownloadCardProps {
  os: string;
  icon: string;
  label: string;
  url: string;
  filename: string;
  size: string;
}

export default function DownloadCard({ os, icon, label, url, filename, size }: DownloadCardProps) {
  return (
    <div className="card download-card">
      <div className="os-icon">{icon}</div>
      <h3>{label}</h3>
      <div className="file-info">{filename}</div>
      <div className="file-size">{size}</div>
      <br />
      <a href={url} className="btn btn-primary" download>
        Download {os} →
      </a>
    </div>
  );
}
