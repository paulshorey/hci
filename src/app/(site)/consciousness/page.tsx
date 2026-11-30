import Image from 'next/image'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import FurtherReading from './further-reading'
import { chapters, introduction, reflection } from './report'
import styles from './report.module.css'

const title = 'Heidegger in the age of artificial intelligence'
const description =
  'Twenty questions about minds, machines and what it means to be, read through Martin Heidegger’s Being and Time.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/consciousness' },
  robots: { index: false },
  openGraph: { title, description, type: 'article', url: '/consciousness' },
}

function Panel({
  number,
  title,
  preview,
  children,
}: {
  number?: number
  title: string
  preview: string
  children: ReactNode
}) {
  return (
    <details className={styles.panel}>
      <summary>
        {number && <span className={styles.number}>{String(number).padStart(2, '0')}</span>}
        <h2>
          <span>{title}</span>
          <span className={styles.preview}>{preview}</span>
        </h2>
        <span className={styles.toggle} aria-hidden="true" />
      </summary>
      <div className={styles.prose}>{children}</div>
    </details>
  )
}

export default function ConsciousnessPage() {
  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <header>
          <div className={styles.masthead}>
            <span>Paul Shorey</span>
            <span>Philosophy &amp; technology</span>
          </div>
          <div className={styles.hero}>
            <div>
              <h1>
                Heidegger <span>in the age of</span> <em>artificial intelligence</em>
              </h1>
              <p>Twenty questions about minds, machines and what it means to be.</p>
            </div>
            <figure className={styles.cover}>
              <Image
                unoptimized
                src="/consciousness/earthrise.webp"
                width={1000}
                height={1000}
                loading="eager"
                fetchPriority="high"
                alt="Earth rising above the grey lunar horizon, seen from Apollo 8."
              />
              <figcaption>
                <span>
                  <cite>Earthrise</cite>, 1968
                </span>
                <span>NASA / Bill Anders</span>
              </figcaption>
            </figure>
          </div>
        </header>
        <Panel title="Introduction" preview="Reading Being and Time in the age of AI.">
          {introduction}
        </Panel>
        {chapters.map((chapter, index) => (
          <Panel
            key={chapter.title}
            number={index + 1}
            title={chapter.title}
            preview={chapter.preview}
          >
            {chapter.body}
          </Panel>
        ))}
        <Panel
          title="Further reading"
          preview="Seven books, with primary texts and research sources."
        >
          <FurtherReading />
        </Panel>
        <Panel
          title="A final philosophical reflection"
          preview="What gives a life value when a machine can outthink us?"
        >
          {reflection}
        </Panel>
      </article>
    </div>
  )
}
