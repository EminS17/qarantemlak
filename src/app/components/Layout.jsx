import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import Icon from './Icon';
import logo from '../../assets/qarant-logo.png';
import headerLogo from '../../assets/qarant-logo-wide.png';

function Logo({ light = false }) {
  return (
    <Link className={`brand ${light ? 'brand-light' : ''}`} to="/" aria-label="Qarant Əmlak ana səhifə">
      {light ? <img src={logo} width="430" height="310" alt="" /> : <img src={headerLogo} width="692" height="246" alt="" />}
    </Link>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    let observer;
    const frame = window.requestAnimationFrame(() => {
      const elements = document.querySelectorAll([
        '.section-kicker',
        '.section-title',
        '.section-lead',
        '.text-muted-custom',
        '.text-action',
        '.feature-photo',
        '.portrait-photo',
        '.value-card',
        '.service-detail',
        '.contact-list > *',
        '.social-panel',
        '.cta-panel',
        '.mini-cta .container',
      ].join(','));

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

      elements.forEach((element, index) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.classList.add('reveal-ready');
        element.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
        observer.observe(element);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [location.pathname]);

  return (
    <div className="site">
      <header className="main-header">
        <div className="container">
          <nav className="navbar navbar-expand-lg px-0">
            <Logo />
            <button className="navbar-toggler shadow-none" type="button" aria-label={open ? 'Menyunu bağla' : 'Menyunu aç'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
              <Icon name={open ? 'x' : 'menu'} />
            </button>
            <div id="main-navigation" className={`navbar-collapse ${open ? 'show' : ''}`} onKeyDown={(event) => {
              if (event.key !== 'Escape' || !open) return;
              setOpen(false);
              event.currentTarget.previousElementSibling?.focus();
            }}>
              <div className="navbar-nav ms-auto align-items-lg-center">
                <NavLink className="nav-link" to="/">Ana səhifə</NavLink>
                <NavLink className="nav-link" to="/haqqimizda">Haqqımızda</NavLink>
                <NavLink className="nav-link" to="/xidmetler">Xidmətlər</NavLink>
                <NavLink className="nav-link" to="/elaqe">Əlaqə</NavLink>
                <a className="nav-phone" href="tel:+994 99 304 44 30"><Icon name="phone" size={17} /> +994 99 304 44 30</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main><Outlet /></main>

      <footer className="main-footer">
        <div className="container position-relative">
          <div className="row g-5 footer-content">
            <div className="col-lg-5"><Logo light /><p className="footer-intro">Daşınmaz əmlak qərarlarınızda şəffaf, peşəkar və etibarlı tərəfdaş.</p></div>
            <div className="col-6 col-lg-2">
              <h3>Naviqasiya</h3>
              <Link to="/">Ana səhifə</Link><Link to="/haqqimizda">Haqqımızda</Link><Link to="/xidmetler">Xidmətlər</Link>
            </div>
            <div className="col-6 col-lg-2">
              <h3>Əlaqə</h3>
              <a href="tel:+994 99 304 44 30">Telefon</a><a href="https://wa.me/994993044430" target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a><Link to="/elaqe">Ünvan</Link>
            </div>
            <div className="col-lg-3">
              <h3>Sosial şəbəkələr</h3>
              <div className="social-row">
                <a href="https://www.instagram.com/qarantemlak/" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
                <a href="https://wa.me/994993044430" target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
                <a href="https://www.tiktok.com/@qarant_emlak" target="_blank" rel="noreferrer" aria-label="TikTok"><Icon name="tiktok" /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Qarant Əmlak</span><span>Bütün hüquqlar qorunur.</span></div>
        </div>
      </footer>
    </div>
  );
}
