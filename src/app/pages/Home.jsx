import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Icon from '../components/Icon';
import EditorialPhoto from '../components/EditorialPhoto';

const heroImages = [
  'https://images.unsplash.com/photo-1748063578185-3d68121b11ff?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=2000',
  'https://images.unsplash.com/photo-1679364297777-1db77b6199be?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=2000',
  'https://images.unsplash.com/photo-1706164971309-fb4785fe6ceb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=2000',
  'https://images.unsplash.com/photo-1757356657991-c3fd6e2e812e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=2000',
];
const featureImage = 'https://images.unsplash.com/photo-1706164971309-fb4785fe6ceb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200';

export default function Home() {
  const [activeImage, setActiveImage] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (paused) return undefined;

    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <>
      <section className="home-hero">
        <div className="hero-backgrounds" aria-hidden="true">
          {heroImages.map((image, index) => (
            <div
              className={`hero-background ${activeImage === index ? 'is-active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
              key={image}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="container position-relative">
          <div className="hero-row">
            <div className="hero-content">
              <span className="hero-location"><span aria-hidden="true" />Bakı, Azərbaycan</span>
              <h1>Əmlakda etibarlı <em>tərəfdaşınız.</em></h1>
              <p>Daşınmaz əmlakla bağlı hər addımda peşəkar dəstək.</p>
              <div className="hero-actions d-flex flex-wrap">
                <Link className="btn btn-brand" to="/elaqe">Bizimlə əlaqə <Icon name="arrow" size={18} /></Link>
                <Link className="btn btn-glass" to="/haqqimizda">Haqqımızda</Link>
              </div>
            </div>
          </div>
          <div className="slide-progress">
            <span className="slide-count" aria-label={`${activeImage + 1}-ci fon şəkli`}>
              {String(activeImage + 1).padStart(2, '0')} <span>/</span> {String(heroImages.length).padStart(2, '0')}
            </span>
            <button type="button" className="slide-toggle" aria-label={paused ? 'Fon şəkillərini oynat' : 'Fon şəkillərini dayandır'} onClick={() => setPaused(!paused)}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                {paused ? <path d="M5 3 13 8l-8 5z" fill="currentColor" /> : <path d="M6 3v10m4-10v10" stroke="currentColor" strokeWidth="2" />}
              </svg>
            </button>
          </div>
        </div>
      </section>

      <div className="trust-band">
        <div className="container">
          <div className="hero-trust">
            <div><Icon name="shield" /><span><strong>Şəffaf xidmət</strong><small>Hər mərhələdə məlumat</small></span></div>
            <div><Icon name="users" /><span><strong>Fərdi yanaşma</strong><small>Sizə uyğun həllər</small></span></div>
            <div><Icon name="document" /><span><strong>Peşəkar dəstək</strong><small>Təhlükəsiz proses</small></span></div>
          </div>
        </div>
      </div>

      <section className="section-space bg-soft">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="feature-photo"><EditorialPhoto src={featureImage} alt="Müasir fərdi yaşayış evi" /><span className="feature-caption">Etibar • Peşəkarlıq • Nəticə</span></div>
            </div>
            <div className="col-lg-6 ps-lg-5">
              <span className="section-kicker">Qarant Əmlak haqqında</span>
              <h2 className="section-title">Sadəcə vasitəçi deyil, <em>sizin tərəfdaşınız.</em></h2>
              <p className="section-lead">Məqsədimiz daşınmaz əmlak prosesini sizin üçün daha rahat, aydın və təhlükəsiz etməkdir.</p>
              <p className="text-muted-custom">Yerli bazarı tanıyan komandamız hər müraciətə fərdi yanaşır, ehtiyacınızı diqqətlə dinləyir və düzgün qərar verməyiniz üçün peşəkar istiqamət göstərir.</p>
              <Link className="text-action" to="/haqqimizda">Şirkət haqqında ətraflı <Icon name="arrow" size={18} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container">
          <div className="cta-panel row align-items-center g-4">
            <div className="col-lg-8"><span className="section-kicker light">Sualınız var?</span><h2>Doğru qərara birlikdə çataq.</h2></div>
            <div className="col-lg-4 text-lg-end"><Link className="btn btn-light-brand" to="/elaqe">Əlaqə saxlayın <Icon name="arrow" size={18} /></Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
