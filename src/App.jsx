import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import './App.css';

import logo from './assets/logo.png';
import acroletras from './assets/acroletras.png';
import hectorImg from './assets/emprendedoresfinancieros2.png';
import patron from './assets/patron.png';
import amasfacLogo from './assets/socios/amasfac.png';
import asproLogo from './assets/socios/asprogama.png';

import ScrollReveal from "./ScrollReveal.jsx";
import ContactForm from "./ContactForm.jsx";

import {
  FaUsers,
  FaChartLine,
  FaHandshake,
  FaShieldAlt,
  FaStar,
  FaBars,
  FaTimes,
  FaEye,
  FaBullseye,
  FaGem,
  FaTrophy,
  FaBriefcase,
  FaCalendarCheck,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";


/* =========================================================
   PERSONAS DEL HERO
   Lee automáticamente las carpetas dentro de:
   src/assets/personas/
========================================================= */

const personImageModules = import.meta.glob(
  './assets/personas/*/*.{png,jpg,jpeg,webp,avif}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);


const personVideoModules = import.meta.glob(
  './assets/personas/*/*.{mp4,webm}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);


/* =========================================================
   SACAR NOMBRE DE PERSONA DESDE LA RUTA

   Ejemplo:
   ./assets/personas/Gerardo/video1.mp4
   =>
   Gerardo
========================================================= */

const getPersonNameFromPath = (path) => {
  const parts = path.split('/');
  return parts[3];
};


/* =========================================================
   AGRUPAR IMÁGENES + VIDEOS POR PERSONA
========================================================= */

const personasMap = {};


/* IMÁGENES */

Object.entries(personImageModules).forEach(([path, src]) => {

  const personName = getPersonNameFromPath(path);

  if (!personasMap[personName]) {
    personasMap[personName] = {
      name: personName,
      image: null,
      videos: [],
    };
  }


  const fileName = path
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '');


  /*
    Preferimos una imagen que tenga
    exactamente el nombre de la carpeta.

    Ejemplo:

    Gerardo/
      Gerardo.png

    Andrea/
      Andrea.png
  */

  if (
    fileName.toLowerCase() === personName.toLowerCase() ||
    !personasMap[personName].image
  ) {
    personasMap[personName].image = src;
  }

});


/* VIDEOS */

Object.entries(personVideoModules).forEach(([path, src]) => {

  const personName = getPersonNameFromPath(path);

  if (!personasMap[personName]) {
    personasMap[personName] = {
      name: personName,
      image: null,
      videos: [],
    };
  }

  personasMap[personName].videos.push(src);

});


/* =========================================================
   ARRAY FINAL DE PERSONAS

   Gerardo primero.
   Después las demás alfabéticamente.
========================================================= */

const heroPersonas = Object
  .values(personasMap)

  .filter(
    (person) =>
      person.image &&
      person.videos.length > 0
  )

  .map((person) => ({
    ...person,
    videos: [...person.videos].sort(),
  }))

  .sort((a, b) => {

    if (a.name.toLowerCase() === 'gerardo') return -1;
    if (b.name.toLowerCase() === 'gerardo') return 1;

    return a.name.localeCompare(b.name);

  });


/* =========================================================
   EMOJIS
========================================================= */

const emojiModules = import.meta.glob(
  './assets/emojis/*.{png,jpg,jpeg,webp,svg,avif}',
  {
    eager: true,
    query: '?url',
    import: 'default'
  }
);


const normalizeAssetName = (value) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/\.[^.]+$/, '')
  .replace(/[^a-z0-9]+/g, '');


const emojis = Object.entries(emojiModules).map(
  ([path, src]) => ({
    name: normalizeAssetName(
      path.split('/').pop()
    ),
    src,
  })
);


const findEmoji = (...names) => {

  const terms = names.map(normalizeAssetName);

  return emojis.find(
    ({ name }) =>
      terms.some(
        (term) => name.includes(term)
      )
  )?.src;

};


/* =========================================================
   OFERTA DE VALOR
========================================================= */

const ofertaValor = [

  {
    id: 1,
    titulo: "Comunidad de Profesionales",
    descripcion:
      "Forma parte de una comunidad de profesionales.",
    icon: <FaUsers />,
    emoji: findEmoji(
      "Comunidad de Profesionales",
      "Comunidad"
    ),
    color: "teal",
  },

  {
    id: 2,
    titulo: "Líderes en el Sector",
    descripcion:
      "Promotoría #1 en el Sureste en Seguros BX+ y líder en Insignia Life.",
    icon: <FaTrophy />,
    emoji: findEmoji(
      "Líderes en el Sector",
      "Líderes"
    ),
    color: "blue",
  },

  {
    id: 3,
    titulo: "Desarrollo Comercial",
    icon: <FaChartLine />,
    emoji: findEmoji(
      "Desarrollo Comercial",
      "Desarrollo"
    ),
    color: "accent",

    bullets: [
      "Programa de arranque rápido",
      "Capacitación constante",
      "Preparación para la obtención de cédula de Agente",
      "Programa de formación 360º (productos, procesos y sistemas)",
    ],
  },

  {
    id: 4,
    titulo: "Acompañamiento",
    descripcion:
      "Brindamos apoyo cercano para que cada asesor cuente con dirección, capacitación y respaldo constante.",
    icon: <FaHandshake />,
    emoji: findEmoji("Acompañamiento"),
    color: "teal",
  },

  {
    id: 5,
    titulo: "Respaldo Profesional",
    icon: <FaShieldAlt />,
    emoji: findEmoji(
      "Respaldo Profesional",
      "Respaldo"
    ),
    color: "blue",

    bullets: [
      "Orientación en trámites ante la CNSF",
      "Respaldo y asesoría en siniestros",
      "Generación de indicadores de ventas y metas para logro de bonos y convenciones",
      "Conocimiento pleno de nuestros socios comerciales",
    ],
  },

];


/* =========================================================
   TESTIMONIOS
========================================================= */

const testimonios = [

  {
    id: 1,
    nombre: "Daniela Benavides",
    rol: "Cliente Acro",

    texto:
      "Acro me ayudó a entender mis opciones y elegir una cobertura que realmente se adaptaba a lo que necesitaba.",

    img:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  },

  {
    id: 2,
    nombre: "Vanessa Salinas",
    rol: "Cliente protegida",

    texto:
      "Me explicaron todo de forma clara y me acompañaron durante el proceso. Sentí mucha confianza desde el primer contacto.",

    img:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  },

  {
    id: 3,
    nombre: "Oscar Miranda",
    rol: "Empresario",

    texto:
      "Encontré una asesoría profesional, rápida y muy cercana. Hoy tengo la tranquilidad de estar bien protegido.",

    img:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
  },

  {
    id: 4,
    nombre: "Mariana Torres",
    rol: "Cliente Acro",

    texto:
      "La atención fue muy clara desde el inicio. Me ayudaron a comparar opciones sin presionarme.",

    img:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
  },

  {
    id: 5,
    nombre: "Carlos Méndez",
    rol: "Cliente protegido",

    texto:
      "Me dieron seguimiento y resolvieron mis dudas. Se nota que conocen muy bien el tema.",

    img:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },

  {
    id: 6,
    nombre: "Fernanda Ruiz",
    rol: "Emprendedora",

    texto:
      "Ahora tengo más tranquilidad porque sé que mi familia y mi patrimonio están protegidos.",

    img:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=400&q=80"
  },

];


/* =========================================================
   ALIANZAS
========================================================= */

const alianzas = [

  {
    nombre: 'AMASFAC',
    logo: amasfacLogo,
    delay: 0
  },

  {
    nombre: 'ASPRO',
    logo: asproLogo,
    delay: 0.15
  },

];


/* =========================================================
   NAVEGACIÓN
========================================================= */

const navLinks = [

  {
    href: '#inicio',
    label: 'Inicio'
  },

  {
    href: '#nosotros',
    label: 'Nosotros'
  },

  {
    href: '#servicios',
    label: 'Oferta de Valor'
  },

  {
    href: '#testimonios',
    label: 'Historias'
  },

  {
    href: '#contacto',
    label: 'Contacto'
  },

];


/* =========================================================
   CONTADOR ANIMADO
========================================================= */

function AnimatedCounter({
  end,
  duration = 2000,
  prefix = "",
  suffix = ""
}) {

  const [count, setCount] = useState(0);

  const [started, setStarted] =
    useState(false);

  const counterRef =
    useRef(null);


  useEffect(() => {

    const observer =
      new IntersectionObserver(

        ([entry]) => {

          if (entry.isIntersecting) {
            setStarted(true);
          }

        },

        {
          threshold: 0.5
        }

      );


    if (counterRef.current) {

      observer.observe(
        counterRef.current
      );

    }


    return () =>
      observer.disconnect();

  }, []);


  useEffect(() => {

    if (!started) return;


    let start = 0;

    const increment =
      end / (duration / 16);


    const timer =
      setInterval(() => {

        start += increment;


        if (start >= end) {

          setCount(end);

          clearInterval(timer);

        } else {

          setCount(
            Math.floor(start)
          );

        }

      }, 16);


    return () =>
      clearInterval(timer);

  }, [
    started,
    end,
    duration
  ]);


  return (

    <span ref={counterRef}>
      {prefix}
      {count}
      {suffix}
    </span>

  );

}


/* =========================================================
   APP
========================================================= */

export default function App() {


  /* =======================================================
     NAV
  ======================================================= */

  const [scrolled, setScrolled] =
    useState(false);


  const [menuOpen, setMenuOpen] =
    useState(false);


  /* =======================================================
     HERO DINÁMICO
  ======================================================= */

  const [
    activePersonIndex,
    setActivePersonIndex
  ] = useState(0);


  const activePerson =
    heroPersonas[
      activePersonIndex
    ] || null;


  /* =======================================================
     NAVBAR SCROLL
  ======================================================= */

  useEffect(() => {

    const handleScroll = () =>
      setScrolled(
        window.scrollY > 60
      );


    window.addEventListener(
      "scroll",
      handleScroll
    );


    handleScroll();


    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);


  /* =======================================================
     BLOQUEAR BODY CUANDO ABRE MENÚ
  ======================================================= */

  useEffect(() => {

    document.body.style.overflow =
      menuOpen
        ? 'hidden'
        : '';


    return () => {

      document.body.style.overflow =
        '';

    };

  }, [menuOpen]);


  /* =======================================================
     ROTAR PERSONAS DEL HERO

     Cada 7 segundos:
     Gerardo -> Andrea -> siguiente...
  ======================================================= */

  useEffect(() => {

    if (
      heroPersonas.length <= 1
    ) {
      return;
    }


    const interval =
      setInterval(() => {

        setActivePersonIndex(
          (current) =>
            (current + 1) %
            heroPersonas.length
        );

      }, 7000);


    return () =>
      clearInterval(interval);

  }, []);


  const closeMenu = () =>
    setMenuOpen(false);


  return (

    <>

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <nav
        className={`
          navbar
          navbar-expand-lg
          fixed-top
          custom-nav
          ${scrolled
            ? "nav-scrolled"
            : ""}
        `}
      >

        <div className="container nav-inner">


          <a
            className="
              navbar-brand
              d-flex
              align-items-center
              gap-2
            "
            href="#inicio"
            onClick={closeMenu}
          >

            <img
              src={logo}
              alt="Acro"
              className="nav-logo"
            />

            <img
              src={acroletras}
              alt="Acro"
              className="brand-logo-text"
            />

          </a>


          <button
            type="button"
            className="nav-toggle"

            aria-label={
              menuOpen
                ? 'Cerrar menú'
                : 'Abrir menú'
            }

            aria-expanded={menuOpen}

            onClick={() =>
              setMenuOpen(
                (open) => !open
              )
            }
          >

            {
              menuOpen
                ? <FaTimes />
                : <FaBars />
            }

          </button>


          <div
            className={`
              nav-menu
              ${menuOpen
                ? 'nav-menu-open'
                : ''}
            `}
          >

            {
              navLinks.map(
                (link) => (

                  <a
                    key={link.href}
                    className="nav-link-custom"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>

                )
              )
            }

          </div>


        </div>

      </nav>


      <main>


        {/* =================================================
            HERO
        ================================================= */}

        <section
          id="inicio"
          className="
            hero-section
            hero-section--kinetic
          "
        >

          <div className="container hero-grid">


            {/* =========================
                TEXTO
            ========================== */}

            <div className="hero-copy">


              <ScrollReveal>

                <motion.h1

                  className="
                    hero-title
                    hero-title--kinetic
                  "

                  animate={{
                    y: [
                      0,
                      -10,
                      0
                    ],
                  }}

                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}

                >

                  <span className="hero-title-line">
                    Conviértete en un
                  </span>

                  <span className="hero-title-line">
                    Emprendedor Financiero
                  </span>

                </motion.h1>

              </ScrollReveal>


              <ScrollReveal>

                <p className="hero-text">

                  Desarrolla tu propio negocio,
                  genera ingresos crecientes y
                  ayuda a las familias a proteger
                  su futuro.

                </p>

              </ScrollReveal>


              <ScrollReveal>

                <div className="hero-buttons">

                  <a
                    href="#contacto"
                    className="btn custom-btn"
                  >
                    Comienza hoy
                  </a>


                  <a
                    href="#nosotros"
                    className="
                      btn
                      custom-btn-outline
                    "
                  >
                    Conoce más
                  </a>

                </div>

              </ScrollReveal>


            </div>


            {/* =================================================
                COLLAGE + PERSONA DINÁMICA
            ================================================= */}

            <div className="hero-figure">


              {
                activePerson && (
                  <>


                    {/* ===========================================
                        VIDEOS
                    =========================================== */}

                    <AnimatePresence mode="wait">


                      <motion.div

                        key={`videos-${activePerson.name}`}

                        className="hero-collage"

                        aria-hidden="true"

                        initial={{
                          opacity: 0,
                        }}

                        animate={{
                          opacity: 1,
                        }}

                        exit={{
                          opacity: 0,
                        }}

                        transition={{
                          duration: 0.7,
                          ease: "easeInOut",
                        }}

                      >


                        {
                          Array.from(
                            {
                              length: 4
                            },
                            (_, i) => {


                              const video =
                                activePerson
                                  .videos[
                                    i %
                                    activePerson
                                      .videos
                                      .length
                                  ];


                              return (

                                <motion.div

                                  key={
                                    `${activePerson.name}-${i}`
                                  }

                                  className={`
                                    hero-collage-tile
                                    hero-collage-tile--${i + 1}
                                  `}

                                  initial={{
                                    opacity: 0,
                                    scale: 0.96,
                                  }}

                                  animate={{
                                    opacity: 1,
                                    scale: 1,
                                  }}

                                  transition={{
                                    duration: 0.65,
                                    delay:
                                      i * 0.08,
                                  }}

                                >

                                  <video

                                    src={video}

                                    autoPlay

                                    muted

                                    loop

                                    playsInline

                                    preload="metadata"

                                  />

                                </motion.div>

                              );

                            }
                          )
                        }


                      </motion.div>


                    </AnimatePresence>


                    {/* ===========================================
                        PERSONA PRINCIPAL
                    =========================================== */}

                    <div className="hero-main-image-wrapper">


                      <AnimatePresence mode="wait">


                        <motion.img
                          key={`person-${activePerson.name}`}
                          src={activePerson.image}
                          alt={`${activePerson.name} — Emprendedor financiero ACRO`}
                          className={`hero-silhouette hero-silhouette--${activePerson.name.toLowerCase()}`}
                        
                          initial={{
                            opacity: 0,
                          }}
                        
                          animate={{
                            opacity: 1,
                          }}
                        
                          exit={{
                            opacity: 0,
                          }}
                        
                          transition={{
                            duration: 0.75,
                            ease: "easeInOut",
                          }}
                        />


                      </AnimatePresence>


                    </div>


                  </>
                )
              }


            </div>


          </div>

        </section>


        {/* =================================================
            NOSOTROS
        ================================================= */}

        <section
          id="nosotros"
          className="about-section"
        >

          <div className="container">

            <div
              className="
                row
                align-items-center
                g-4
                about-row
              "
            >


              <div className="col-lg-5">

                <ScrollReveal>

                  <div className="about-profile">

                    <div className="about-circle-wrapper">

                      <div
                        className="
                          circle
                          circle-one
                        "
                      />

                      <div
                        className="
                          circle
                          circle-two
                        "
                      />

                      <div className="about-circle-image">

                        <img
                          src={hectorImg}
                          alt="Héctor Acosta Rodríguez"
                        />

                      </div>

                    </div>

                  </div>

                </ScrollReveal>

              </div>


              <div className="col-lg-7">

                <ScrollReveal>

                  <div className="about-copy">


                    <span className="section-pill">
                      SOBRE NOSOTROS
                    </span>


                    <h2 className="about-heading">

                      Formamos emprendedores
                      financieros en seguros

                    </h2>


                    <p className="about-text">

                      En ACRO creemos que el éxito
                      se construye a través del
                      conocimiento, la disciplina
                      y el acompañamiento adecuado.

                    </p>


                    <p className="about-text">

                      Por eso nos dedicamos a
                      desarrollar emprendedores
                      financieros en seguros,
                      brindándoles capacitación,
                      mentoría y las herramientas
                      necesarias para construir
                      una carrera sólida.

                    </p>


                    <div className="about-stats-line">


                      <div className="about-stat">

                        <div className="about-stat-icon">

                          {
                            findEmoji("100")
                              ? (
                                <img
                                  src={
                                    findEmoji(
                                      "100"
                                    )
                                  }
                                  alt=""
                                />
                              )
                              : (
                                <FaBriefcase />
                              )
                          }

                        </div>


                        <div>

                          <h3>

                            +

                            <AnimatedCounter
                              end={100}
                            />

                          </h3>

                          <p>
                            Empresarios Patrimoniales
                          </p>

                        </div>

                      </div>


                      <div className="about-stat">

                        <div className="about-stat-icon">

                          {
                            findEmoji("18")
                              ? (
                                <img
                                  src={
                                    findEmoji(
                                      "18"
                                    )
                                  }
                                  alt=""
                                />
                              )
                              : (
                                <FaCalendarCheck />
                              )
                          }

                        </div>


                        <div>

                          <h3>

                            <AnimatedCounter
                              end={18}
                            />

                            +

                          </h3>

                          <p>
                            Años de experiencia
                          </p>

                        </div>

                      </div>


                    </div>


                  </div>

                </ScrollReveal>

              </div>


            </div>

          </div>

        </section>


        {/* =================================================
            MISIÓN, VISIÓN Y VALORES
        ================================================= */}

        <section
          id="esencia"

          className="
            essence-section
            section-patron
            section-patron--white
          "

          style={{
            '--wm-pattern':
              `url(${patron})`
          }}
        >

          <div className="container">


            <div
              className="
                section-header
                text-center
                essence-header
              "
            >

              <span className="section-pill">
                NUESTRA ESENCIA
              </span>


              <h2 className="section-title">

                Misión, visión y valores

              </h2>

            </div>


            <div className="essence-grid">


              <ScrollReveal>

                <div
                  className="
                    essence-card
                    essence-card--compact
                  "
                >

                  <div
                    className="
                      essence-icon
                      essence-icon--vision
                    "
                  >

                    {
                      findEmoji("Visión")
                        ? (
                          <img
                            src={
                              findEmoji(
                                "Visión"
                              )
                            }
                            alt=""
                          />
                        )
                        : (
                          <FaEye />
                        )
                    }

                  </div>


                  <h3>
                    Visión
                  </h3>


                  <p className="essence-text">

                    Consolidarnos como la
                    promotoría referente en el
                    sureste de México, formando
                    emprendedores patrimoniales
                    que generen impacto positivo
                    y construyan legados
                    duraderos.

                  </p>

                </div>

              </ScrollReveal>


              <ScrollReveal>

                <div
                  className="
                    essence-card
                    essence-card--compact
                  "
                >

                  <div
                    className="
                      essence-icon
                      essence-icon--mission
                    "
                  >

                    {
                      findEmoji("Misión")
                        ? (
                          <img
                            src={
                              findEmoji(
                                "Misión"
                              )
                            }
                            alt=""
                          />
                        )
                        : (
                          <FaBullseye />
                        )
                    }

                  </div>


                  <h3>
                    Misión
                  </h3>


                  <p className="essence-text">

                    Transformamos personas con
                    alto potencial en empresarios
                    patrimoniales que generan un
                    impacto positivo en la
                    sociedad al impulsar el
                    bienestar financiero,
                    fortalecer el patrimonio y la
                    creación de un legado.

                  </p>

                </div>

              </ScrollReveal>


              <ScrollReveal>

                <div
                  className="
                    essence-card
                    essence-card--compact
                  "
                >

                  <div
                    className="
                      essence-icon
                      essence-icon--values
                    "
                  >

                    {
                      findEmoji(
                        "Valores",
                        "Valor"
                      )
                        ? (
                          <img
                            src={
                              findEmoji(
                                "Valores",
                                "Valor"
                              )
                            }
                            alt=""
                          />
                        )
                        : (
                          <FaGem />
                        )
                    }

                  </div>


                  <h3>
                    Valores
                  </h3>


                  <div className="value-chips">

                    <span>
                      Pasión
                    </span>

                    <span>
                      Honestidad
                    </span>

                    <span>
                      Confianza
                    </span>

                    <span>
                      Servicio
                    </span>

                    <span>
                      Trabajo en equipo
                    </span>

                  </div>

                </div>

              </ScrollReveal>


            </div>


            <ScrollReveal>

              <blockquote className="values-quote">

                Donde la{" "}

                <strong>
                  pasión
                </strong>{" "}

                inspira, la{" "}

                <strong className="accent">
                  honestidad
                </strong>{" "}

                fortalece, la{" "}

                <strong className="accent">
                  confianza
                </strong>{" "}

                crece, el{" "}

                <strong className="accent">
                  servicio
                </strong>{" "}

                fideliza y el{" "}

                <strong className="accent">
                  trabajo en equipo
                </strong>{" "}

                hace la diferencia.

              </blockquote>

            </ScrollReveal>


          </div>

        </section>


        {/* =================================================
            OFERTA DE VALOR
        ================================================= */}

        <section

          id="servicios"

          className="
            services-section
            section-watermark
            section-watermark--acro
          "

          style={{
            '--wm-logo':
              `url(${logo})`
          }}

        >

          <div className="container">


            <div
              className="
                section-header
                text-center
              "
            >

              <span className="section-pill">
                OFERTA DE VALOR
              </span>


              <h2
                className="
                  section-title
                  section-title--sm
                "
              >

                Impulsamos tu crecimiento
                comercial

              </h2>

            </div>


            <div className="offer-grid">


              {
                ofertaValor.map(
                  (item) => (

                    <ScrollReveal
                      key={item.id}
                    >

                      <article className="offer-card">


                        <div
                          className={`
                            offer-icon-wrap
                            offer-icon-wrap--${item.color}
                          `}
                        >

                          <div className="offer-icon">

                            {
                              item.emoji

                                ? (
                                  <img
                                    src={
                                      item.emoji
                                    }
                                    alt=""
                                  />
                                )

                                : item.icon
                            }

                          </div>

                        </div>


                        <h3>
                          {item.titulo}
                        </h3>


                        {
                          item.descripcion && (

                            <p className="offer-desc">
                              {
                                item.descripcion
                              }
                            </p>

                          )
                        }


                        {
                          item.bullets && (

                            <ul className="offer-list">

                              {
                                item.bullets.map(
                                  (bullet) => (

                                    <li key={bullet}>
                                      {bullet}
                                    </li>

                                  )
                                )
                              }

                            </ul>

                          )
                        }


                      </article>

                    </ScrollReveal>

                  )
                )
              }


            </div>


          </div>

        </section>


        {/* =================================================
            CTA INTERMEDIO
        ================================================= */}

        <section

          className="
            cta-banner-section
            section-patron
            section-patron--dark
          "

          style={{
            '--wm-pattern':
              `url(${patron})`
          }}

        >

          <div className="container">

            <div className="cta-banner-content">

              <h2>

                Forma parte de ACRO y descubre
                cómo desarrollar tu potencial
                dentro de una industria con
                grandes oportunidades de
                crecimiento

              </h2>


              <a
                href="#contacto"
                className="btn section-btn"
              >

                Quiero unirme

              </a>

            </div>

          </div>

        </section>


        {/* =================================================
            TESTIMONIOS
        ================================================= */}

        <section
          id="testimonios"
          className="testimonials-section"
        >

          <div className="container">


            <div
              className="
                section-header
                text-center
                testimonials-header
              "
            >

              <h2 className="testimonials-title">

                Ellos ya emprendieron en ACRO

              </h2>

            </div>


            <Swiper

              modules={[
                Autoplay,
                Pagination
              ]}

              spaceBetween={26}

              slidesPerView={3}

              loop={true}

              autoplay={{
                delay: 4200,
                disableOnInteraction: false
              }}

              pagination={{
                clickable: true
              }}

              breakpoints={{

                0: {
                  slidesPerView: 1,
                  spaceBetween: 16
                },

                640: {
                  slidesPerView: 1.15,
                  spaceBetween: 20,
                  centeredSlides: true
                },

                768: {
                  slidesPerView: 2,
                  spaceBetween: 22,
                  centeredSlides: false
                },

                1200: {
                  slidesPerView: 3,
                  spaceBetween: 26
                },

              }}

              className="testimonials-swiper"

            >


              {
                testimonios.map(
                  (item) => (

                    <SwiperSlide
                      key={item.id}
                    >

                      <div className="testimonial-card">


                        <div className="testimonial-top">


                          <img
                            src={item.img}
                            alt={item.nombre}
                            className="testimonial-img"
                          />


                          <div className="testimonial-meta">

                            <h3>
                              {item.nombre}
                            </h3>


                            <span>
                              {item.rol}
                            </span>


                            <div className="testimonial-stars">

                              {
                                [...Array(5)].map(
                                  (_, i) => (
                                    <FaStar
                                      key={i}
                                    />
                                  )
                                )
                              }

                            </div>

                          </div>


                        </div>


                        <p className="testimonial-text">

                          "{item.texto}"

                        </p>


                      </div>

                    </SwiperSlide>

                  )
                )
              }


            </Swiper>


          </div>

        </section>


        {/* =================================================
            ALIANZAS
        ================================================= */}

        <section
          id="alianzas"
          className="alliances-section"
        >

          <div className="container">


            <div
              className="
                section-header
                text-center
                alliances-header
              "
            >

              <h2 className="section-title">
                Alianzas
              </h2>

            </div>


            <div className="alliances-logos">


              {
                alianzas.map(
                  (item) => (

                    <motion.div

                      key={item.nombre}

                      className="alliance-logo-card"

                      initial={{
                        opacity: 0,
                        y: 20
                      }}

                      whileInView={{
                        opacity: 1,
                        y: 0
                      }}

                      viewport={{
                        once: true
                      }}

                      transition={{
                        duration: 0.5,
                        delay: item.delay
                      }}

                    >

                      <img
                        src={item.logo}
                        alt={item.nombre}
                      />

                    </motion.div>

                  )
                )
              }


            </div>


          </div>

        </section>


        {/* =================================================
            CONTACTO
        ================================================= */}

        <section

          id="contacto"

          className="
            contact-section
            section-patron
            section-patron--dark
          "

          style={{
            '--wm-pattern':
              `url(${patron})`
          }}

        >

          <div className="container">


            <div
              className="
                row
                align-items-start
                g-4
              "
            >


              <div className="col-lg-4">

                <div className="contact-info">


                  <span
                    className="
                      section-pill
                      light
                    "
                  >

                    REGISTRO

                  </span>


                  <h2 className="contact-heading">

                    Da el primer paso hacia la
                    vida que mereces

                  </h2>


                </div>

              </div>


              <div className="col-lg-8">

                <ContactForm />

              </div>


            </div>


          </div>

        </section>


      </main>


      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="site-footer">

        <div className="container">


          <div className="footer-grid">


            <div className="footer-brand">


              <div className="footer-brand-logos">

                <img
                  src={acroletras}
                  alt="ACRO Asesores Patrimoniales"
                  className="footer-logo-text"
                />

              </div>


              <p>
                Comprometidos con tu crecimiento.
              </p>


            </div>


            <div className="footer-col">


              <h4>
                Menú
              </h4>


              <nav className="footer-nav">

                {
                  navLinks.map(
                    (link) => (

                      <a
                        key={link.href}
                        href={link.href}
                      >

                        {link.label}

                      </a>

                    )
                  )
                }

              </nav>


            </div>


            <div className="footer-col">


              <h4>
                Contacto
              </h4>


              <div className="footer-contact-item">

                <FaMapMarkerAlt />

                <span>
                  Mérida, Yucatán, México
                </span>

              </div>


              <div className="footer-contact-item">

                <FaPhone />

                <a href="tel:9999999999">

                  999 423 7649

                </a>

              </div>


              <div className="footer-contact-item">

                <FaEnvelope />

                <a href="mailto:contacto@acro.com">

                  contacto@acro.com

                </a>

              </div>


            </div>


            <div className="footer-col">


              <h4>
                Redes sociales
              </h4>


              <div className="footer-socials">


                <a

                  href="https://www.facebook.com/share/1BadEZydc2/?mibextid=wwXIfr"

                  target="_blank"

                  rel="noreferrer"

                  aria-label="Facebook"

                >

                  <FaFacebook />

                </a>


                <a

                  href="https://www.instagram.com/acroasesores?igsh=MWEzM3o1eHhxZWFtcQ%3D%3D&utm_source=qr"

                  target="_blank"

                  rel="noreferrer"

                  aria-label="Instagram"

                >

                  <FaInstagram />

                </a>


                <a

                  href="https://linkedin.com"

                  target="_blank"

                  rel="noreferrer"

                  aria-label="LinkedIn"

                >

                  <FaLinkedin />

                </a>


              </div>


            </div>


          </div>


          <div className="site-map">


            <iframe

              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.318009213335!2d-89.61593142470488!3d21.01995798808069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13!3m3!1m2!1s0x8f56777652fb63f7%3A0xd9731b0e2390c84b!2sACRO%20Asesores%20Patrimoniales!5e0!3m2!1ses-419!2smx!4v1783707072842!5m2!1ses-419!2smx"

              title="Ubicación ACRO Asesores Patrimoniales"

              loading="lazy"

              allowFullScreen

              referrerPolicy="
                strict-origin-when-cross-origin
              "

            />


          </div>


          <div className="footer-bottom">

            <span>

              © {new Date().getFullYear()} ACRO
              Asesores Patrimoniales. Todos los
              derechos reservados.

            </span>

          </div>


        </div>

      </footer>


    </>

  );

}