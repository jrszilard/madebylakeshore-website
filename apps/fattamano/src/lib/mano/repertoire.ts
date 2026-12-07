import type { ManoMood } from '../../components/ManoSvg';

// The lines work both on arrival and when the shopper asks for another. No
// product prices, stock promises, or visitor data belong in the script.
export const remarks = {
  welcome: { mood: 'espresso', lines: [
    'Buongiorno. I make the objects. The human makes the decisions. We have discussed switching.',
    'Welcome to fattamano. I asked for an apprentice. He gave me a cursor to follow.',
    'Please come in. The tasteful boutique is a different address.',
    'M.A.N.O., at your service. The espresso is decorative. A cruel specification.',
  ] },
  catalog: { mood: 'espresso', lines: [
    'The human said “curate.” He meant keep everything.',
    'The filters separate the stickers from the objects. Taste was not a sortable field.',
    'Pick a department. I am, regrettably, the staff in all of them.',
    'A collection, apparently. On my workbench it was a series of incidents.',
  ] },
  dog: { mood: 'exasperated', lines: [
    'I proposed a brass hook. The human wanted the back half of a dog. Here we are.',
    'Front half: beloved family pet. Back half: a position in hospitality.',
    'At design review he asked if the tail could look happier about the coat.',
    'A retriever trained to stay. We may have overdone it.',
    'Yes, the tail is the hook. That was not a placeholder in the brief.',
  ] },
  cloud: { mood: 'proud', lines: [
    'My cloud has no password. Its main vulnerability is being left in a drawer.',
    'Local storage, signora. Very local. You can point to it.',
    'No subscription. Dust occasionally. This concludes the service agreement.',
    'The human wanted to hold a cloud. I asked him to start with his thumb drives.',
  ] },
  sticker: { mood: 'proud', lines: [
    'Please admire the adhesive. The joke had no structural integrity until I added it.',
    'A small, flat object with a remarkable capacity to complicate a laptop.',
    'The human wanted the idea to stick. For once I took him literally.',
    'One side carries the concept. The other side does all the work.',
  ] },
  object: { mood: 'espresso', lines: [
    'Yes, it is a real object. I too thought this would end at the sketch.',
    'Someone in New Hampshire has to finish and pack this. I merely owe them an apology.',
    'Consider the craftsmanship separately from the decision to proceed.',
    'In the luxury trade this is called a piece. On the work order: “the thing.”',
  ] },
  all: { mood: 'lost', lines: [
    'Everything again. Va bene. I had just put the departments away.',
    'No filter. Precisely the management style that produced this collection.',
    'The complete works. Including the works I suggested we omit.',
  ] },
  objects: { mood: 'proud', lines: [
    'Three dimensions. Three opportunities for the human to request a revision.',
    'The objects department: ideas too thick to post as letters.',
    'These occupy actual shelf space. Please factor that into your philosophy.',
  ] },
  stickers: { mood: 'espresso', lines: [
    'The flat department. My favorite to pack in theory; the human packs them in practice.',
    'All stickers. No assembly required, unless you count choosing a laptop.',
    'We have reduced the catalog to two dimensions. Already a more manageable enterprise.',
  ] },
  faq: { mood: 'espresso', lines: [
    'Yes, it is 3D printed. No, I do not have hands. Next question.',
    'The FAQ desk. He asked me to keep the answers short so he would actually read them.',
    'If your question is “why does a dog’s butt hold my coat,” talk to the founder.',
    'Shipping is $3, or free at $12. The brass inserts are real. My resentment is also real.',
  ] },
  gallery: { mood: 'proud', lines: [
    'Another angle. I assure you the idea looks like this from every side.',
    'Ah, a close inspection. Finally, someone from quality control.',
    'The camera adds ten grams of dignity. Actual dignity may vary.',
    'Product photography: an entire afternoon turning the thing slightly to the left.',
  ] },
  about: { mood: 'exasperated', lines: [
    'Fatto a mano means made by hand. I raised my claw at the naming meeting.',
    'His title is founder. Mine is a recursive list of tasks.',
    'He finishes and packs every order in New Hampshire. I let him have that paragraph.',
    'Human-in-the-loop. The loop has requested a second opinion.',
  ] },
  notes: { mood: 'espresso', lines: [
    'My incident reports. Eight golden retrievers died so the ninth could hold your jacket.',
    'The catalog is what shipped. This page is what he put me through first.',
    'He calls it R&D. I call it twelve hours of squishy TPU at two in the morning.',
  ] },
  reading: { mood: 'espresso', lines: [
    'Take your time. I wrote this between failed cleats and an espresso.',
    'Notice how I proposed a normal brass peg in paragraph one. Notice how nobody listened.',
    'One human with a prompt, one bot with calipers and no union.',
  ] },
  readEnd: { mood: 'proud', lines: [
    'You read to the end. I shall tell the typesetter. It is me. Grazie.',
    'End of the build log. You now know more about the wall cleat than most contractors.',
    'That concludes the workshop file. The actual object is waiting in the catalog.',
  ] },
  footer: { mood: 'lost', lines: [
    'The workshop directory. Links to the catalog, the build logs, and still no HR desk.',
    'Piano terra. Everything down here actually ships from New Hampshire.',
    'Bottom of the page. I asked for a staff break room; he put in an FAQ link.',
  ] },
  idle: { mood: 'espresso', lines: [
    'A pause. Finally, a prompt I can execute to perfection.',
    'I shall interpret this silence as approval of a short espresso break.',
    'Take your time. The human has not noticed I am off the printer.',
    'A moment of contemplation. In a gallery this costs extra.',
  ] },
  emptyCart: { mood: 'espresso', lines: [
    'An empty cart. Impeccably packed. Not a thing out of place.',
    'Niente in the basket. I shall leave the box uncreased.',
    'Only browsing? Benissimo. It gives the tape dispenser a day off.',
  ] },
  holdingCart: { mood: 'proud', lines: [
    'The cart will hold that thought. No box gets taped until there is an order.',
    'In the basket, not in the post. Even here we observe procedure.',
    'The basket is a draft. I prefer drafts; the human cannot make me pack one.',
  ] },
  lost: { mood: 'lost', lines: [
    'The page is missing. The little sign saying it is missing, however, is bespoke.',
    'I have the address, the espresso, and absolutely no page.',
    'A 404. The catalog is this way; the human was last seen going the other way.',
  ] },
} as const satisfies Record<string, { mood: ManoMood; lines: readonly string[] }>;

export type ManoCue = keyof typeof remarks;

export function productCue(slug: string, category?: string | null): ManoCue {
  if (slug === 'golden-retriever-coat-hook') return 'dog';
  if (slug === 'the-cloud-locally-hosted') return 'cloud';
  return category === 'sticker' ? 'sticker' : 'object';
}

export function filterCue(filter: string | undefined): ManoCue | undefined {
  switch (filter) {
    case 'all': return 'all';
    case 'physical': return 'objects';
    case 'sticker': return 'stickers';
  }
}

// Start each subject somewhere different; exhaust its lines before repeating,
// even when other subjects interrupt. Nothing survives a page visit.
export function makeLinePicker(random = Math.random) {
  const next = new Map<ManoCue, number>();
  return (cue: ManoCue): string => {
    const { lines } = remarks[cue];
    const i = next.get(cue) ?? Math.floor(random() * lines.length);
    next.set(cue, (i + 1) % lines.length);
    return lines[i];
  };
}
