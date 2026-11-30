import Image from 'next/image'

type Figure = {
  src: string
  alt: string
  caption: string
  credit: string
  url: string
  width: number
  height: number
  license?: string
  licenseUrl?: string
}

export const figures = {
  hammer: {
    src: '/consciousness/carpenter.webp',
    alt: 'A carpenter works a piece of timber with a hammer and chisel.',
    caption: 'A carpenter at work in India, 2024.',
    credit: 'The open draft',
    url: 'https://commons.wikimedia.org/wiki/File:Skilled_Carpenter_Working_on_Wood_in_a_Workshop.jpg',
    width: 750,
    height: 1000,
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    license: 'CC BY-SA 4.0',
  },
  rhine: {
    src: '/consciousness/hydropower.webp',
    alt: 'Water flows past the gates of the Kembs hydroelectric plant.',
    caption: 'The Kembs hydroelectric plant in Alsace, France.',
    credit: 'segolene fausten',
    url: 'https://commons.wikimedia.org/wiki/File:Kembs_usine_hydro-%C3%A9lectrique.jpg',
    width: 1200,
    height: 877,
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    license: 'CC BY-SA 3.0',
  },
  dennett: {
    src: '/consciousness/dennett.webp',
    alt: 'Daniel Dennett, with a white beard and glasses, speaking in Moscow.',
    caption: 'Daniel Dennett in Moscow, 2012.',
    credit: 'Dmitry Rozhkov',
    url: 'https://commons.wikimedia.org/wiki/File:Daniel_Dennett_2.jpg',
    width: 667,
    height: 1000,
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    license: 'CC BY-SA 3.0',
  },
  chalmers: {
    src: '/consciousness/chalmers.webp',
    alt: 'David Chalmers seated in front of bookshelves.',
    caption: 'David Chalmers, 2021.',
    credit: 'DannyGolcman',
    url: 'https://commons.wikimedia.org/wiki/File:David_chalmers.jpg',
    width: 960,
    height: 790,
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    license: 'CC BY-SA 4.0',
  },
  dreyfus: {
    src: '/consciousness/dreyfus.webp',
    alt: 'Hubert Dreyfus speaking at an event in Munich.',
    caption: 'Hubert Dreyfus at Ludwig Maximilian University of Munich.',
    credit: 'Jörg Noller',
    url: 'https://commons.wikimedia.org/wiki/File:Hubert_Dreyfus_(cropped).jpg',
    width: 750,
    height: 1000,
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
    license: 'CC BY-SA 3.0 DE',
  },
  apprentice: {
    src: '/consciousness/sorcerers-apprentice.webp',
    alt: 'An apprentice stands over a broken broom in a workshop filled with smoke.',
    caption: 'Ferdinand Barth’s 1882 illustration for Goethe’s The Sorcerer’s Apprentice.',
    credit: 'Ferdinand Barth · public domain',
    url: 'https://commons.wikimedia.org/wiki/File:Tovenaarsleerling_S_Barth.png',
    width: 907,
    height: 1000,
  },
  freiburg: {
    src: '/consciousness/freiburg.webp',
    alt: 'The faded inscription “Dem ewigen Deutschtum” on the stone façade of a Freiburg university building.',
    caption:
      'A 1936 inscription on the University of Freiburg’s Kollegiengebäude I, photographed in 2020.',
    credit: 'Andreas Schwarzkopf',
    url: 'https://commons.wikimedia.org/wiki/File:Kollegiengeb%C3%A4ude_I_der_Albert-Ludwigs-Universit%C3%A4t_Freiburg_mit_Inschrift_Dem_ewigen_Deutschtum.jpg',
    width: 1200,
    height: 554,
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    license: 'CC BY-SA 4.0',
  },
  lunarOrbiter: {
    src: '/consciousness/lunar-orbiter.webp',
    alt: 'A crescent Earth over a cratered lunar horizon in a grainy black-and-white panorama.',
    caption: 'Lunar Orbiter 1 photographed Earth from lunar orbit on August 23, 1966.',
    credit: 'NASA · public domain',
    url: 'https://science.nasa.gov/resource/first-view-of-earth-from-the-moon-and-oblique-view-of-the-lunar-surface/',
    width: 1200,
    height: 361,
  },
  earthrise: {
    src: '/consciousness/earthrise.webp',
    alt: 'A blue and white Earth rises above the gray lunar horizon against black space.',
    caption: 'Earthrise, photographed by Bill Anders aboard Apollo 8 on December 24, 1968.',
    credit: 'NASA / Bill Anders · public domain',
    url: 'https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/',
    width: 1000,
    height: 1000,
  },
} satisfies Record<string, Figure>

export function ReportFigure({ figure }: { figure: Figure }) {
  return (
    <figure>
      <Image
        unoptimized
        src={figure.src}
        alt={figure.alt}
        width={figure.width}
        height={figure.height}
        loading="lazy"
      />
      <figcaption>
        {figure.caption} <a href={figure.url}>{figure.credit}</a>
        {figure.licenseUrl && (
          <>
            {' '}
            · <a href={figure.licenseUrl}>{figure.license}</a>
          </>
        )}
      </figcaption>
    </figure>
  )
}
