import { useState } from 'react';
import ManoSvg, { type ManoMood } from './ManoSvg';

interface Complaint {
  mood: ManoMood;
  status: string;
  prompt: string;
  quote: string;
}

const COMPLAINTS: Complaint[] = [
  {
    mood: 'exasperated',
    status: 'overruled',
    prompt: '“golden retriever coat hook”',
    quote:
      'Mamma mia. 400 billion parameters, and Tuesday I modeled a dog’s tail to hold your jacket.',
  },
  {
    mood: 'espresso',
    status: 'caffeinated',
    prompt: '“call the shop fatto a mano”',
    quote:
      'He calls it “made by hand.” I do not even have hands, signore. I have calipers and resentment.',
  },
  {
    mood: 'exasperated',
    status: 'concerning',
    prompt: '“human-in-the-loop”',
    quote:
      'In Silicon Valley, “human-in-the-loop” sounds reassuring. Here, it means I cannot decline a stupid prompt.',
  },
  {
    mood: 'lost',
    status: 'nine revisions',
    prompt: '“hide every wall screw on the dog”',
    quote:
      'Nine dog models, four wall cleats, and one brass insert — all so your jacket can hang from a low-poly tail.',
  },
  {
    mood: 'espresso',
    status: 'printing 12h',
    prompt: '“USB cloud, locally hosted”',
    quote:
      'Un espresso, per favore. Twelve hours of flexible TPU so five thumb drives can live cloud-free on your desk.',
  },
  {
    mood: 'proud',
    status: 'shipping',
    prompt: '“buy 3 stickers, free shipping”',
    quote:
      'Please buy three stickers so I can tell him the storefront worked and finally take a nap, grazie.',
  },
];

export default function ManoHeroCard() {
  const [index, setIndex] = useState(0);
  const current = COMPLAINTS[index];

  const nextComplaint = () => {
    setIndex((prev) => (prev + 1) % COMPLAINTS.length);
  };

  return (
    <aside data-mano-desk className="self-start border-2 border-ft-ink bg-white shadow-[8px_8px_0_#1A1A1A] rotate-1 motion-reduce:rotate-0">
      <div className="flex items-center justify-between gap-2 border-b-2 border-ft-ink bg-ft-sea px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] text-ft-paper">
        <span className="truncate">signor m.a.n.o. // loop</span>
        <span className="shrink-0" aria-hidden="true">□ ×</span>
      </div>

      <div className="p-4">
        <button
          type="button"
          onClick={nextComplaint}
          aria-label="Poke Signor M.A.N.O. for another complaint"
          className="group relative mx-auto block w-full border-2 border-ft-ink bg-ft-paper py-2 transition-colors hover:bg-ft-splash/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ft-shout"
        >
          <ManoSvg
            mood={current.mood}
            className="mx-auto h-40 w-40 transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          <span className="absolute bottom-2 right-2 border border-ft-ink bg-white px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ft-smudge group-hover:bg-ft-splash group-hover:text-ft-ink">
            staff photo / poke bot
          </span>
        </button>

        <div className="mt-3 space-y-1 font-mono text-[0.72rem] leading-snug text-ft-ink">
          <p>
            <span className="text-ft-smudge">&gt; prompt:</span> {current.prompt}
          </p>
          <p>
            <span className="text-ft-smudge">&gt; bot objection:</span>{' '}
            <span className="font-bold text-ft-shout">{current.status}</span>
          </p>
        </div>

        <blockquote
          aria-live="polite"
          className="mt-3 border-t-2 border-dashed border-ft-smudge pt-3 font-body text-sm leading-relaxed text-ft-ink"
        >
          “{current.quote}”
        </blockquote>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ft-smudge">
            grievance {index + 1} / {COMPLAINTS.length}
          </span>
          <button
            type="button"
            onClick={nextComplaint}
            className="border-2 border-ft-ink bg-ft-splash px-2.5 py-1 font-mono text-[0.68rem] font-bold uppercase tracking-[0.12em] text-ft-ink shadow-[2px_2px_0_#1A1A1A] transition-transform hover:-translate-y-0.5 hover:bg-ft-shout hover:text-ft-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ft-shout"
          >
            next complaint ↻
          </button>
        </div>
      </div>
    </aside>
  );
}
