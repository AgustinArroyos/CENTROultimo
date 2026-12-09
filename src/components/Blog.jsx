import { FaMinus, FaPlus } from 'react-icons/fa';
import styles from './styles/InscripcionInicio.module.css';

const faqs = [
  {
    question: '¿Qué programas académicos ofrece el instituto?',
    answer: 'El instituto ofrece una variedad de programas académicos orientados principalmente hacia la tecnología y la informática. Actualmente contamos con: Operador de PC, Auxiliar en reparación de PC, Diseño asistido por computadora (AutoCAD), Auxiliar en instalaciones eléctricas domiciliarias, Programador web, Marketing digital, Programador, Secretario Administrativo y Auxiliar Administrativo.',
  },
  {
    question: '¿Cuál es el costo de inscripción para cada cursada?',
    answer: 'La inscripción y la cursada son totalmente gratis.',
  },
  {
    question: '¿Dónde se dictan los cursos?',
    answer: 'Nos encontramos en Posadas, Misiones. Sebastopol 3075 - sede BAPAyC.',
  },
  {
    question: '¿Cuál es el proceso de admisión y cuáles son los requisitos?',
    answer: 'Para inscribirse en el instituto, es necesario completar el formulario de inscripción en nuestra página web oficial. Durante el proceso, se te pedirá que subas los documentos requeridos, como una copia de tu DNI, y cualquier otra documentación relevante. Asegúrate de revisar las fechas importantes en nuestro calendario académico para no perder los plazos. Una vez que hayas completado el registro y enviado los documentos, recibirás un correo con la confirmación de tu inscripción y los siguientes pasos a seguir.',
  },
  {
    question: '¿Cuál es la política del instituto respecto al uso de tecnología en el aula?',
    answer: 'La política del instituto respecto al uso de tecnología en el aula incluye el uso de dispositivos electrónicos y plataformas en línea como el aula virtual en la plataforma Moodle, donde se ofrece contenido didáctico, actividades y evaluaciones.',
  },
];

export default function Blog() {
  return (
    <section className={styles.section} aria-labelledby="preguntas-frecuentes">
      <div className={`${styles.container} ${styles.faqLayout}`}>
        <h2 id="preguntas-frecuentes" className={styles.faqTitle}>Preguntas frecuentes</h2>
        <div className={styles.questions}>
          {faqs.map(({ question, answer }) => (
            <details key={question} className={styles.question}>
              <summary>
                <span>{question}</span>
                <span className={styles.indicator} aria-hidden="true">
                  <FaPlus className={styles.plus} />
                  <FaMinus className={styles.minus} />
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
