import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import styles from './styles/InscripcionInicio.module.css';

export default function Gancho() {
  return (
    <section className={styles.section} aria-labelledby="inscripcion-inicio">
      <div className={`${styles.container} ${styles.enrollment}`}>
        <h2 id="inscripcion-inicio" className={styles.enrollmentTitle}>
          Empezá tu formación <span>gratuita</span>
        </h2>
        <Link to="/inscripcion" className={styles.enrollmentLink}>
          Inscribirme <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
