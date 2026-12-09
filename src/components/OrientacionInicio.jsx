import formacionPractica from '../assets/images/formacion-practica.jpg';
import styles from './styles/OrientacionInicio.module.css';

const pasos = [
  {
    titulo: 'Elegí un curso',
    descripcion: 'Seleccioná la formación que te interesa en el formulario de preinscripción.',
  },
  {
    titulo: 'Buscá un horario',
    descripcion: 'Revisá las sedes y los horarios disponibles para el curso que elegiste.',
  },
  {
    titulo: 'Enviá tus datos',
    descripcion: 'Completá tus datos personales. El centro puede contactarte para confirmar si hay vacantes y qué documentación tenés que presentar.',
  },
];

export default function OrientacionInicio() {
  return (
    <div className={styles.container}>
      <section className={styles.intro} aria-labelledby="formacion-en-posadas">
        <div className={styles.introCopy}>
          <h2 id="formacion-en-posadas">Formación profesional en Posadas</h2>
          <p>
            En el Centro de Formación Profesional Itinerante N.º 2 combinamos teoría y práctica
            para que puedas desarrollar habilidades para el trabajo.
          </p>
        </div>
        <img
          src={formacionPractica}
          alt="Imagen ilustrativa de una docente guiando a dos estudiantes adultos en una práctica con computadora"
          width="1536"
          height="1024"
          loading="lazy"
          className={styles.photo}
        />
      </section>

      <section className={styles.steps} aria-labelledby="como-preinscribirte">
        <h2 id="como-preinscribirte">Cómo preinscribirte</h2>
        <ol className={styles.stepList} role="list">
          {pasos.map(({ titulo, descripcion }, index) => (
            <li key={titulo}>
              <div className={styles.stepNumber} aria-hidden="true">{index + 1}</div>
              <h3>{titulo}</h3>
              <p>{descripcion}</p>
            </li>
          ))}
        </ol>
        <p className={styles.note}>La preinscripción no confirma tu vacante.</p>
      </section>
    </div>
  );
}
