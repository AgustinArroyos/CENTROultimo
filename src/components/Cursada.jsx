import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaPause, FaPlay } from 'react-icons/fa';
import { useCatalogo } from '../hooks/useCatalogo';
import styles from './styles/Cursada.module.css';

function CoursePoster({ src, nombre }) {
  const [failed, setFailed] = useState(false);
  return <div className={styles.poster}>{src && !failed
    ? <img src={src} alt={`Afiche de ${nombre}`} onError={() => setFailed(true)} loading="lazy" />
    : <p className={styles.missingPoster}>Afiche no disponible</p>}</div>;
}

export default function Cursada() {
  const { cursos, loading, error, recargar } = useCatalogo();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const multiple = cursos.length > 1;
  const running = multiple && !loading && !error && !paused && !hovered && !hidden;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChange = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPaused(true);
    };
    const visibilityChange = () => setHidden(document.hidden);
    media.addEventListener('change', motionChange);
    document.addEventListener('visibilitychange', visibilityChange);
    return () => {
      media.removeEventListener('change', motionChange);
      document.removeEventListener('visibilitychange', visibilityChange);
    };
  }, []);

  useEffect(() => {
    setActive(0);
    trackRef.current?.scrollTo({ left: 0, behavior: 'instant' });
  }, [cursos, loading]);

  const goTo = useCallback((index) => {
    const track = trackRef.current;
    if (!track || !cursos.length) return;
    const next = (index + cursos.length) % cursos.length;
    const card = track.children[next];
    track.scrollTo({ left: card.offsetLeft, behavior: reducedMotion ? 'instant' : 'smooth' });
  }, [cursos.length, reducedMotion]);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => goTo(active + 1), 6000);
    return () => window.clearTimeout(timer);
  }, [active, running, goTo]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let width = track.clientWidth;
    const observer = new ResizeObserver(() => {
      if (width === track.clientWidth) return;
      width = track.clientWidth;
      track.scrollTo({ left: track.children[activeRef.current]?.offsetLeft || 0, behavior: 'instant' });
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [loading, cursos]);

  const manualGoTo = (index) => { setPaused(true); goTo(index); };
  const syncPosition = () => {
    const track = trackRef.current;
    if (!track) return;
    let closest = 0;
    let distance = Infinity;
    Array.from(track.children).forEach((card, index) => {
      const delta = Math.abs(card.offsetLeft - track.scrollLeft);
      if (delta < distance) { closest = index; distance = delta; }
    });
    setActive(closest);
  };

  return (
    <section id="cursada" className={styles.section} aria-labelledby="courses-heading">
      <div className={styles.container}>
        <div className={styles.heading}>
          <h2 id="courses-heading">Nuestros cursos</h2>
          <Link to="/cursos" className={styles.allCourses}>Ver todos los cursos <FaArrowRight aria-hidden="true" /></Link>
        </div>
        {loading ? <p className={styles.message} role="status">Cargando cursos...</p>
          : error ? <p className={styles.message} role="alert">No se pudieron cargar los cursos. <button type="button" onClick={recargar}>Reintentar</button></p>
            : !cursos.length ? <p className={styles.message}>No hay cursos disponibles por el momento.</p>
              : (
                <div role="region" aria-roledescription="carrusel" aria-label="Cursos disponibles"
                  onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setPaused(true)}>
                  <div id="courses-track" ref={trackRef} className={`${styles.track} ${!multiple ? styles.single : ''}`}
                    tabIndex={multiple ? 0 : undefined} aria-label="Cursos. Usá las flechas izquierda y derecha para recorrerlos"
                    onScroll={syncPosition} onPointerDown={() => setPaused(true)}
                    onKeyDown={(event) => {
                      if (event.target !== event.currentTarget || !multiple || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                      event.preventDefault();
                      manualGoTo(event.key === 'Home' ? 0 : event.key === 'End' ? cursos.length - 1 : active + (event.key === 'ArrowRight' ? 1 : -1));
                    }}>
                    {cursos.map((curso, index) => (
                      <article key={curso.id} className={styles.card} role="group" aria-roledescription="diapositiva"
                        aria-label={`${index + 1} de ${cursos.length}: ${curso.nombre}`}
                        aria-hidden={index !== active ? true : undefined} inert={index !== active ? '' : undefined}>
                        <CoursePoster key={curso.imagenInicioUrl} src={curso.imagenInicioUrl} nombre={curso.nombre} />
                        <div className={styles.copy}>
                          <h3>{curso.nombre}</h3><p>{curso.descripcion}</p>
                          <Link to={`/cursos/${curso.id}`} tabIndex={index === active ? 0 : -1} className={styles.courseLink}>
                            Ver curso <FaArrowRight aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                  {multiple && (
                    <div className={styles.controls}>
                      <div className={styles.navigation}>
                        <button type="button" className={styles.arrow} aria-label="Curso anterior" aria-controls="courses-track" onClick={() => manualGoTo(active - 1)}><FaArrowLeft aria-hidden="true" /></button>
                        <span className={styles.counter} aria-live={running ? 'off' : 'polite'} aria-atomic="true">{active + 1} <span>de {cursos.length}</span></span>
                        <button type="button" className={styles.arrow} aria-label="Curso siguiente" aria-controls="courses-track" onClick={() => manualGoTo(active + 1)}><FaArrowRight aria-hidden="true" /></button>
                      </div>
                      <div className={styles.indicators} role="group" aria-label="Elegir curso">
                        {cursos.map((curso, index) => (
                          <button key={curso.id} type="button" aria-label={`Mostrar curso ${index + 1}: ${curso.nombre}`} aria-current={index === active ? 'true' : undefined} onClick={() => manualGoTo(index)}><span /></button>
                        ))}
                      </div>
                      <button type="button" className={styles.playback} onPointerDown={event => event.preventDefault()} onClick={() => setPaused(value => !value)} aria-controls="courses-track">
                        {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}{paused ? 'Reanudar' : 'Pausar'}
                      </button>
                    </div>
                  )}
                </div>
              )}
      </div>
    </section>
  );
}
