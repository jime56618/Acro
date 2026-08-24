import React, { useEffect, useRef, useState } from 'react';
import { FaBars, FaTimes, FaMapMarkerAlt, FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import logo from './assets/logo.png';
import acroletras from './assets/acroletras.png';
import hectorImg from './assets/emprendedoresfinancieros2.png';
import patron from './assets/patron.png';
import heroVideo from './assets/hero.mp4';
import ContactForm from './ContactForm.jsx';
import { findEmoji } from './utils/emojis.js';
import './LandingAlt.css';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
];

const statCards = [
  {
    id: 'empresarios',
    variant: 'teal',
    emoji: findEmoji('100'),
    value: '+100',
    label: 'Empresarios patrimoniales formados en ACRO',
    tag: 'Comunidad sólida',
  },
  {
    id: 'experiencia',
    variant: 'navy',
    emoji: findEmoji('18'),
    value: '18+',
    label: 'Años de experiencia en el sector',
    tag: 'Trayectoria comprobada',
  },
  {
    id: 'lideres',
    variant: 'accent',
    emoji: findEmoji('Líderes', 'Lideres'),
    value: '#1',
    label: 'Promotoría en el Sureste en Seguros BX+',
    tag: 'Líderes en el sector',
  },
  {
    id: 'desarrollo',
    variant: 'slate',
    emoji: findEmoji('Desarrollo'),
    value: '360°',
    label: 'Formación en productos, procesos y sistemas',
    tags: ['Capacitación', 'Mentoría', 'Crecimiento', 'Cédula'],
  },
  {
    id: 'director',
    variant: 'hero',
    emoji: null,
    photo: hectorImg,
    value: 'Héctor Acosta Rodríguez',
    label: 'Director ACRO',
    tag: 'Dirección y respaldo',
  },
];

export default function LandingAlt() {
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.controls = false;
    const tryPlay = () => { video.play().catch(() => {}); };
    tryPlay();
    video.addEventListener('canplay', tryPlay);
    return () => video.removeEventListener('canplay', tryPlay);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="landing-alt">
      <header className="alt-nav-wrap">
        <nav className="alt-nav">
          <a href="#inicio" className="alt-brand" onClick={closeMenu}>
            <img src={logo} alt="Acro" className="alt-nav-logo" />
            <img src={acroletras} alt="Acro" className="alt-nav-logo-text" />
          </a>

          <div className={`alt-nav-links ${menuOpen ? 'alt-nav-links-open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
            ))}
            <a href="/" className="alt-nav-version" onClick={closeMenu}>Ver landing completa</a>
          </div>

          <a href="#contacto" className="alt-nav-cta" onClick={closeMenu}>Comienza hoy</a>

          <button
            type="button"
            className="alt-nav-toggle"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
      </header>

      <main>
        <section
          id="inicio"
          className="alt-hero section-patron section-patron--dark"
          style={{ '--wm-pattern': `url(${patron})` }}
        >
          <video ref={videoRef} className="alt-hero-video" autoPlay muted loop playsInline preload="auto">
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="alt-hero-overlay" />

          <div className="container alt-hero-inner">
            <div className="alt-hero-copy">
              <span className="alt-hero-kicker">Emprendedor financiero</span>
              <h1>Carrera para Emprendedores Financieros</h1>
              <p>
                Únete a una promotoría con respaldo real y construye tu negocio en seguros patrimoniales.
              </p>
              <a href="#contacto" className="alt-hero-btn">¡Quiero unirme a ACRO!</a>
            </div>

            <div id="nosotros" className="alt-cards">
              {statCards.map((card) => (
                <article
                  key={card.id}
                  className={`alt-card alt-card--${card.variant}${card.photo ? ' alt-card--director' : ''}`}
                >
                  <div className="alt-card-top">
                    {card.photo ? (
                      <div className="alt-card-avatar">
                        <img src={card.photo} alt={card.value} />
                      </div>
                    ) : card.emoji ? (
                      <div className="alt-card-emoji">
                        <img src={card.emoji} alt="" />
                      </div>
                    ) : null}
                  </div>

                  <div className="alt-card-body">
                    <div className={`alt-card-stat${card.photo ? ' alt-card-stat--name' : ''}`}>
                      <strong>{card.value}</strong>
                      <span>{card.label}</span>
                    </div>

                    {card.tags ? (
                      <div className="alt-card-tags">
                        {card.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    ) : (
                      <span className="alt-card-tag">{card.tag}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contacto"
          className="alt-contact section-patron section-patron--dark"
          style={{ '--wm-pattern': `url(${patron})` }}
        >
          <div className="container">
            <div className="alt-contact-grid">
              <div className="alt-contact-copy">
                <span className="alt-kicker">Registro</span>
                <h2>Da el primer paso hacia la vida que mereces</h2>
                <p>Completa el formulario y un asesor de ACRO te contactará para iniciar tu proceso.</p>

                <div className="alt-contact-details">
                  <div><FaMapMarkerAlt /><span>Mérida, Yucatán, México</span></div>
                  <div><FaPhone /><a href="tel:9999999999">(999) 999 9999</a></div>
                  <div><FaEnvelope /><a href="mailto:contacto@acro.com">contacto@acro.com</a></div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="alt-footer">
        <div className="container alt-footer-inner">
          <div className="alt-footer-brand">
            <img src={logo} alt="Acro" />
            <img src={acroletras} alt="Acro" />
          </div>
          <div className="alt-footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          </div>

          <div className="alt-footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.318009213335!2d-89.61593142470488!3d21.01995798808069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f56777652fb63f7%3A0xd9731b0e2390c84b!2sACRO%20Asesores%20Patrimoniales!5e0!3m2!1ses-419!2smx!4v1783707072842!5m2!1ses-419!2smx"
              title="Ubicación ACRO Asesores Patrimoniales"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <span>© {new Date().getFullYear()} ACRO Asesores Patrimoniales</span>
        </div>
      </footer>
    </div>
  );
}
