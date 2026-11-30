import styles from './reading.module.css'

const books = [
  {
    title: 'The Question Concerning Technology',
    author: 'Martin Heidegger',
    href: 'https://www.cs.gettysburg.edu/~duncjo01/assets/writings/library/question_concerning_technology.html',
    description: (
      <>
        The most directly relevant continuation of <em>Being and Time</em> for understanding
        technological civilization and the reduction of reality to resources.
      </>
    ),
  },
  {
    title: "What Computers Still Can't Do",
    author: 'Hubert Dreyfus',
    href: 'https://mitpress.mit.edu/9780262041348/what-computers-still-cant-do/',
    description:
      "Connects Heidegger's embodied and situated philosophy with the fundamental limitations of classical AI.",
  },
  {
    title: 'Consciousness Explained',
    author: 'Daniel Dennett',
    href: 'https://www.hachettebookgroup.com/titles/daniel-dennett/consciousness-explained/9780316180665/',
    description:
      'Challenges the intuitive conception of a unified conscious observer residing within the brain.',
  },
  {
    title: 'The Conscious Mind',
    author: 'David Chalmers',
    href: 'https://consc.net/the-conscious-mind/',
    description:
      'The philosophical case for taking subjective experience seriously as a problem not obviously exhausted by functional explanation.',
  },
  {
    title: 'Reasons and Persons',
    author: 'Derek Parfit',
    href: 'https://academic.oup.com/book/12484',
    description:
      'Explores whether personal identity is really what we think it is, using thought experiments about duplication and psychological continuity.',
  },
  {
    title: 'Being You',
    author: 'Anil Seth',
    href: 'https://www.anilseth.com/being-you/',
    description:
      'A contemporary neuroscientific account of perception, consciousness and the constructed nature of selfhood.',
  },
  {
    title: 'The Ego Tunnel',
    author: 'Thomas Metzinger',
    href: 'https://www.hachettebookgroup.com/titles/thomas-metzinger/the-ego-tunnel/9780465020690/',
    description:
      'Particularly relevant to your question about whether the self and soul might emerge from sophisticated neural processes.',
  },
]

export default function FurtherReading() {
  return (
    <>
      <p>
        These works form a particularly rewarding intellectual journey from Heidegger toward
        contemporary artificial intelligence and the philosophy of consciousness.
      </p>
      <ul className={styles.books}>
        {books.map((book) => (
          <li key={book.title}>
            <a className={styles.titleCard} href={book.href}>
              <cite>{book.title}</cite>
              <span>{book.author}</span>
            </a>
            <p>{book.description}</p>
          </li>
        ))}
      </ul>
      <p>
        Additional research sources include the{' '}
        <a href="https://plato.stanford.edu/entries/heidegger/">
          Stanford Encyclopedia of Philosophy&apos;s entry on Heidegger
        </a>
        , the <a href="https://www.lacan.com/heidespie.html">1966 Der Spiegel interview</a>, and the
        interdisciplinary research report{' '}
        <a href="https://arxiv.org/abs/2308.08708">Consciousness in Artificial Intelligence</a>.
      </p>
      <p>
        The contemporary AI scenarios in this report are philosophical extrapolations, not
        established predictions. In particular, neither Heidegger&apos;s philosophy nor current
        neuroscientific theory conclusively determines whether artificial systems could experience
        consciousness.
      </p>
    </>
  )
}
