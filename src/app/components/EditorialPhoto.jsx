import { useState } from 'react';
import Icon from './Icon';

export default function EditorialPhoto({ src, alt }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className="photo-fallback" role="img" aria-label={`${alt} — şəkil yüklənmədi`}>
      <Icon name="home" size={36} />
      <span>Şəkil yüklənmədi</span>
    </div>
  ) : (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
  );
}
