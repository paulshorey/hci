import styles from './report.module.css'

export default function SelfDiagram() {
  return (
    <figure className={styles.comparison}>
      <div>
        <strong>Cartesian theater</strong>
        <svg viewBox="0 0 160 80" aria-hidden="true">
          <path d="M25 14 L118 40 L25 66 M25 40 H118" />
          <circle cx="25" cy="14" r="5" />
          <circle cx="25" cy="40" r="5" />
          <circle cx="25" cy="66" r="5" />
          <circle cx="118" cy="40" r="11" />
        </svg>
        <p>Perceptions converge on a single inner observer.</p>
      </div>
      <div>
        <strong>Narrative self</strong>
        <svg viewBox="0 0 160 80" aria-hidden="true">
          <path d="M22 46 L52 15 L98 23 L135 48 L75 65 Z M22 46 L98 23 M52 15 L75 65 L98 23" />
          <circle cx="22" cy="46" r="5" />
          <circle cx="52" cy="15" r="5" />
          <circle cx="98" cy="23" r="5" />
          <circle cx="135" cy="48" r="5" />
          <circle cx="75" cy="65" r="5" />
        </svg>
        <p>Perception, memory and language together give rise to a sense of self.</p>
      </div>
      <figcaption>
        A conceptual illustration of two different ways of understanding consciousness, rather than
        a neurological diagram.
      </figcaption>
    </figure>
  )
}
