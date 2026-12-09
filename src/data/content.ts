import { sitePath } from '../utils/urls';

export interface Artwork {
  src: string;
  srcset?: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export type Category = 'Installation' | 'Collaboration' | 'Exhibition' | 'Workshop' | 'Gathering';
type ContentStatus = 'concept' | 'published';

interface Story {
  slug: string;
  title: string;
  category: Category;
  status: ContentStatus;
  summary: string;
  cover: Artwork;
  body: string[];
  gallery?: Artwork[];
}

export interface Project extends Story {
  year?: number;
  participants?: { name: string; role?: string }[];
  selected?: boolean;
  archive?: boolean;
  layout: 'wide' | 'split';
}

export interface Program extends Story {
  phase: 'upcoming' | 'past';
  date?: string;
  location?: string;
  registrationUrl?: string;
}

function artwork(name: string, alt: string, width: number, height: number, caption: string): Artwork {
  return { src: sitePath(`/artwork/${name}.webp`), alt, width, height, caption };
}

export const encounter: Artwork = {
  ...artwork(
    'encounter', 'A dense black mesh folds into overlapping loops on a vermilion ground.', 1100, 880,
    'Encounter Study · Art Lounge visual identity',
  ),
  srcset: `${sitePath('/artwork/encounter-640.webp')} 640w, ${sitePath('/artwork/encounter.webp')} 1100w`,
};
const softStructures = artwork(
  'soft-structures', 'Fine ivory lines loop into layered arcs against an olive-black ground.', 960, 640,
  'Loop study · Placeholder artwork',
);
const commonGround = artwork(
  'common-ground', 'Narrow dark lines sweep together across a field of dusty terracotta.', 960, 780,
  'Convergence study · Placeholder artwork',
);
const afterimage = artwork(
  'afterimage', 'Lavender and pink contours ripple outward on a deep aubergine ground.', 900, 680,
  'Optical study · Placeholder artwork',
);
const openForm = artwork(
  'open-form', 'Ink diamonds turn in a loose grid on a yellow-green ground.', 960, 650,
  'Modular study · Placeholder artwork',
);
const listening = artwork(
  'listening', 'Pale parallel lines bend into a waveform on a blue-black ground.', 940, 690,
  'Wave study · Placeholder artwork',
);
const workingTable = artwork(
  'working-table', 'Interlaced wine-red ellipses form a rosette on a muted rose ground.', 960, 670,
  'Orbit study · Placeholder artwork',
);
const notesInSpace = artwork(
  'notes-in-space', 'A sequence of amber ellipses turns and overlaps on a charcoal-brown ground.', 960, 670,
  'Spatial study · Placeholder artwork',
);

export const projects: Project[] = [
  {
    slug: 'soft-structures', title: 'Soft Structures', category: 'Installation', status: 'concept',
    summary: 'A study in tension, suspension, and the quiet weight of flexible materials.',
    cover: softStructures, selected: true, layout: 'wide',
    body: [
      'Soft Structures imagines a room held in tension. Suspended threads, pliable surfaces, and the gaps between them would make the room feel different with each step.',
      'The proposal begins with a simple question. How much structure does a material need before we start to read it as architecture? The installation would invite visitors to find their own routes through that question.',
    ],
    gallery: [notesInSpace, softStructures],
  },
  {
    slug: 'common-ground', title: 'Common Ground', category: 'Collaboration', status: 'concept',
    summary: 'An exchange between practices, built around what happens when a surface is shared.',
    cover: commonGround, selected: true, layout: 'split',
    body: [
      'Common Ground proposes a shared surface for makers working with different materials and methods. Each contribution would begin where someone else left off, carrying traces of the previous gesture into the next one.',
      'The work would remain open to revision for the duration of the exchange. A set of process notes could follow where the contributors agreed, diverged, or changed their minds.',
    ],
    gallery: [commonGround, workingTable],
  },
  {
    slug: 'afterimage', title: 'Afterimage', category: 'Exhibition', status: 'concept',
    summary: 'An exhibition proposal about the images that stay with us after we look away.',
    cover: afterimage, archive: true, layout: 'wide',
    body: [
      'Afterimage proposes a sequence of works that move between persistence and disappearance. Light, repetition, and pauses between images would make looking itself part of the exhibition.',
      'The sequence could extend beyond the room through an invitation to write down an image you remember without trying to retrieve it.',
    ],
  },
  {
    slug: 'open-form', title: 'Open Form', category: 'Workshop', status: 'concept',
    summary: 'A workshop format for making with simple constraints and trading unfinished ideas.',
    cover: openForm, archive: true, layout: 'split',
    body: [
      'Open Form is a workshop proposal in which participants begin with a shared set of shapes and rules. Each round changes one constraint, so the results can be read as a series of decisions alongside the objects they produce.',
      'The session would end with a table of unfinished work and time to exchange the methods that surprised us.',
    ],
  },
];

export const programs: Program[] = [
  {
    slug: 'room-for-listening', title: 'A Room for Listening', category: 'Gathering', status: 'concept',
    phase: 'upcoming', summary: 'A listening session for sounds that usually sit in the background.',
    cover: listening,
    body: [
      'This gathering would bring people into a room to listen closely to field recordings, fragments of conversation, and the sounds of the room itself.',
      'Between listening intervals, participants would have space to reflect on what they noticed and how listening together changed what they heard.',
    ],
  },
  {
    slug: 'the-working-table', title: 'The Working Table', category: 'Workshop', status: 'concept',
    phase: 'upcoming', summary: 'An open studio format for sharing methods, materials, and work in progress.',
    cover: workingTable,
    body: [
      'The Working Table proposes a shared studio session built around a single table. Bring a material, a question, or something you are still working out. The group would make time for short demonstrations and unstructured making.',
      'The format is designed to work across practices and experience levels, with room to observe, join in, or exchange a technique.',
    ],
  },
  {
    slug: 'notes-in-space', title: 'Notes in Space', category: 'Exhibition', status: 'concept',
    phase: 'past', summary: 'A sample archive entry for documenting a small exhibition.',
    cover: notesInSpace,
    body: [
      'This example shows how a past exhibition could be documented. A published entry can include the venue, contributors, installation views, and a short account of the questions that shaped the work.',
    ],
  },
];

export const collaborationAreas = [
  {
    title: 'Artistic projects',
    body: 'Exhibitions, installations, commissions, and research in development with artists, galleries, and exhibition spaces.',
  },
  {
    title: 'Learning and public programs',
    body: 'Workshops, talks, and gatherings made with universities, cultural institutions, and independent creative communities.',
  },
  {
    title: 'Cross-disciplinary partnerships',
    body: 'Projects with brands, venues, and event partners where the context and the artistic idea can shape each other.',
  },
];

export function programDate(date?: string) {
  if (!date) return 'Date to be announced';
  return new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}
