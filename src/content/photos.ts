/**
 * Photos of Grande Prairie used as section backgrounds. They come from Wikimedia Commons and are credited
 * in the footer, as their licences require. They were cropped, colour-adjusted and resized for the web,
 * and are shared under the same licences.
 */
export interface Photo {
  /** Large version; a 1280px version sits next to it with a `-sm` suffix. */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Short place name shown in the corner of the photo. */
  place: string;
  /** The photo's title on Wikimedia Commons, used in the credits. */
  title: string;
  author: string;
  license: "CC BY-SA 3.0" | "CC BY-SA 4.0";
  source: string;
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const licenseUrl: Record<Photo["license"], string> = {
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

/** `/images/gp/x.webp` becomes `/images/gp/x-sm.webp`. */
export const smallSrc = (src: string) => src.replace(/\.webp$/, "-sm.webp");

export const photos = {
  crystalLake: {
    src: "/images/gp/crystal-lake.webp",
    width: 2400,
    height: 1800,
    alt: "Crystal Lake in Grande Prairie under a blue sky with scattered clouds",
    place: "Crystal Lake, Grande Prairie",
    title: "Grand Prairie Crystal Lake",
    author: "Masterhatch",
    license: "CC BY-SA 4.0",
    source: commons("Grand_Prairie_Crystal_Lake.jpg"),
  },
  muskoseepi: {
    src: "/images/gp/muskoseepi.webp",
    width: 2400,
    height: 1575,
    alt: "Open lawn and spruce trees in Muskoseepi Park, with a downtown office tower in the distance",
    place: "Muskoseepi Park, Grande Prairie",
    title: "Downtown Grande Prairie from Muskoseepi Park",
    author: "Grant Berg",
    license: "CC BY-SA 3.0",
    source: commons("Downtown_Grande_Prairie_from_Muskoseepi_Park_-_panoramio.jpg"),
  },
  bearCreek: {
    src: "/images/gp/bear-creek.webp",
    width: 2400,
    height: 1275,
    alt: "Bear Creek in Muskoseepi Park, with the Northwestern Polytechnic campus beyond the trees",
    place: "Bear Creek and Northwestern Polytechnic",
    title: "Douglas Cardinal designed GPRC",
    author: "Grant Berg",
    license: "CC BY-SA 3.0",
    source: commons("Douglas_Cardinal_designed_GPRC_-_panoramio.jpg"),
  },
  saddleHills: {
    src: "/images/gp/saddle-hills.webp",
    width: 1880,
    height: 1916,
    alt: "Spruce trees silhouetted against an orange sunset sky",
    place: "Saddle Hills, near Grande Prairie",
    title: "Saddle Hills sunset",
    author: "Grant Berg",
    license: "CC BY-SA 3.0",
    source: commons("Saddle_Hills_sunset_-_panoramio.jpg"),
  },
  skylineWinter: {
    src: "/images/gp/skyline-winter.webp",
    width: 2287,
    height: 1112,
    alt: "Downtown Grande Prairie on a winter afternoon, seen across snowy brush",
    place: "Downtown Grande Prairie in December",
    title: "301217-gpskyline",
    author: "Tyler Barr (Oreotoast)",
    license: "CC BY-SA 4.0",
    source: commons("301217-gpskyline.jpg"),
  },
} satisfies Record<string, Photo>;

export const photoCredits: Photo[] = Object.values(photos);
