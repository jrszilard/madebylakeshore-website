export type ManoMood = 'exasperated' | 'proud' | 'lost' | 'espresso';

interface Props {
  mood?: ManoMood;
  className?: string;
  label?: string;
}

/**
 * M.A.N.O. (Machine-Assisted Nonsense Operator) — Signor Mano, fattamano's
 * exasperated Italian artisan AI robot mascot.
 * Hand-built vector geometry locked to the fattamano brand palette.
 */
export default function ManoSvg({
  mood = 'exasperated',
  className = 'w-44 h-44',
  label = 'Signor M.A.N.O., fattamano Italian AI robot mascot',
}: Props) {
  return (
    <svg
      viewBox="0 0 240 232"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      {/* Ground shadow */}
      <ellipse cx="120" cy="218" rx="68" ry="8" fill="#1A1A1A" opacity="0.14" />

      {/* === LEFT ARM: Classic Italian pinched-fingers robot claw === */}
      <g>
        {/* Shoulder joint */}
        <circle cx="68" cy="158" r="9" fill="#D6CFC0" stroke="#1A1A1A" strokeWidth="3" />
        {/* Upper & forearm pipe */}
        <path
          d="M64 162 L38 166 L36 128"
          stroke="#1A1A1A"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M64 162 L38 166 L36 128"
          stroke="#E7E2D6"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Elbow bolt */}
        <circle cx="38" cy="166" r="5" fill="#2E86AB" stroke="#1A1A1A" strokeWidth="2.5" />
        {/* Wrist cuff */}
        <rect x="27" y="120" width="18" height="8" rx="3" fill="#FFD93D" stroke="#1A1A1A" strokeWidth="2.5" />
        {/* Pinched mechanical Italian hand (che cosa?!) */}
        <path
          d="M27 120 C24 111 26 101 31 94 C33 91 36 91 37 94 L39 102 L41 94 C43 91 46 92 46 96 C47 104 46 113 44 120 Z"
          fill="#FBF9F4"
          stroke="#1A1A1A"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Pinched fingertip seams */}
        <path d="M32 95 L34 109 M38 94 L38 109 M43 96 L41 110" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
        {/* Expressive gesture motion ticks */}
        <path d="M18 96 L12 91 M24 85 L22 78 M49 85 L53 79" stroke="#FF3D2E" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* === RIGHT ARM: Holding tiny steaming espresso cup === */}
      <g>
        {/* Shoulder joint */}
        <circle cx="172" cy="158" r="9" fill="#D6CFC0" stroke="#1A1A1A" strokeWidth="3" />
        {/* Arm pipe */}
        <path
          d="M176 162 L202 164 L206 146"
          stroke="#1A1A1A"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M176 162 L202 164 L206 146"
          stroke="#E7E2D6"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Elbow bolt */}
        <circle cx="202" cy="164" r="5" fill="#2E86AB" stroke="#1A1A1A" strokeWidth="2.5" />
        {/* Mechanical saucer-tray grip */}
        <ellipse cx="207" cy="144" rx="18" ry="4.5" fill="#FBF9F4" stroke="#1A1A1A" strokeWidth="2.5" />
        {/* Espresso cup */}
        <path
          d="M196 125 H218 L215 142 C214.5 144 200 144 199 142 Z"
          fill="#FBF9F4"
          stroke="#1A1A1A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Tiny red Italian stripe on cup */}
        <path d="M197.5 133 H216.5" stroke="#FF3D2E" strokeWidth="2.5" />
        {/* Cup handle */}
        <path d="M217 128 C224 128 224 138 216 138" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Animated espresso steam */}
        <g className="ft-steam">
          <path d="M203 119 C200 113 206 109 203 103" stroke="#8A8580" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M211 118 C208 112 214 107 211 100" stroke="#8A8580" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* === TORSO CHASSIS === */}
      <g>
        {/* Hard offset shadow */}
        <rect x="73" y="137" width="102" height="75" rx="12" fill="#1A1A1A" />
        {/* Main body */}
        <rect x="69" y="133" width="102" height="75" rx="12" fill="#E7E2D6" stroke="#1A1A1A" strokeWidth="3" />
        {/* Subtle inner panel */}
        <rect x="81" y="151" width="78" height="46" rx="6" fill="#FBF9F4" stroke="#1A1A1A" strokeWidth="2.5" />

        {/* Italian tricolor badge (using brand palette: olive / paper / shout red) */}
        <g>
          <rect x="88" y="158" width="8" height="14" fill="#5C6E3A" stroke="#1A1A1A" strokeWidth="1.8" />
          <rect x="96" y="158" width="8" height="14" fill="#FBF9F4" stroke="#1A1A1A" strokeWidth="1.8" />
          <rect x="104" y="158" width="8" height="14" fill="#FF3D2E" stroke="#1A1A1A" strokeWidth="1.8" />
        </g>

        {/* Patience dial gauge (needle pinned into red zone) */}
        <g>
          <circle cx="141" cy="167" r="11" fill="#FFD93D" stroke="#1A1A1A" strokeWidth="2.2" />
          <path d="M134 167 A7 7 0 0 1 148 167" stroke="#1A1A1A" strokeWidth="1.5" />
          <path d="M144 161 A7 7 0 0 1 148 167" stroke="#FF3D2E" strokeWidth="2.5" />
          <path d="M141 167 L147 162" stroke="#1A1A1A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="141" cy="167" r="2" fill="#1A1A1A" />
        </g>

        {/* Engraved chest badge */}
        <rect x="88" y="180" width="64" height="12" rx="2" fill="#1A1A1A" />
        <text
          x="120"
          y="189.2"
          textAnchor="middle"
          fill="#FFD93D"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          M.A.N.O.
        </text>
      </g>

      {/* === RED ARTISAN NECKERCHIEF === */}
      <g>
        <path
          d="M84 128 Q120 142 156 128 L152 141 Q120 152 88 141 Z"
          fill="#FF3D2E"
          stroke="#1A1A1A"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Jaunty neckerchief knot & tails */}
        <path
          d="M135 137 L154 147 L146 154 L132 143 Z"
          fill="#FF3D2E"
          stroke="#1A1A1A"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="133" cy="139" r="5" fill="#FF3D2E" stroke="#1A1A1A" strokeWidth="2.5" />
      </g>

      {/* === HEAD (RETRO CRT HOUSING) === */}
      <g>
        {/* Antenna poking up through beret */}
        <line x1="120" y1="31" x2="120" y2="14" stroke="#1A1A1A" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="120" cy="12" r="6" fill="#FFD93D" stroke="#1A1A1A" strokeWidth="2.5" className="ft-antenna-led" />
        <path d="M107 10 Q103 14 107 18" stroke="#2E86AB" strokeWidth="2" strokeLinecap="round" />
        <path d="M133 10 Q137 14 133 18" stroke="#2E86AB" strokeWidth="2" strokeLinecap="round" />

        {/* Ear knobs */}
        <rect x="52" y="76" width="12" height="24" rx="4" fill="#2E86AB" stroke="#1A1A1A" strokeWidth="2.8" />
        <rect x="176" y="76" width="12" height="24" rx="4" fill="#2E86AB" stroke="#1A1A1A" strokeWidth="2.8" />

        {/* Hard offset head shadow */}
        <rect x="67" y="51" width="114" height="82" rx="16" fill="#1A1A1A" />
        {/* Head outer shell */}
        <rect x="63" y="47" width="114" height="82" rx="16" fill="#FBF9F4" stroke="#1A1A1A" strokeWidth="3" />

        {/* Dark CRT visor screen */}
        <rect x="75" y="58" width="90" height="52" rx="9" fill="#1A1A1A" />
        {/* Subtle CRT glass reflection */}
        <path d="M82 65 H102" stroke="#FBF9F4" strokeWidth="2" strokeLinecap="round" opacity="0.22" />

        {/* === FACIAL EXPRESSIONS BY MOOD === */}
        {mood === 'exasperated' && (
          <g>
            {/* Dramatic slanted brows */}
            <path d="M88 73 L109 78" stroke="#FF3D2E" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M152 72 L131 77" stroke="#FF3D2E" strokeWidth="3.5" strokeLinecap="round" />
            {/* Half-lidded glowing CRT eyes glancing sideways */}
            <circle cx="99" cy="86" r="7.5" fill="#FFD93D" />
            <circle cx="141" cy="86" r="7.5" fill="#FFD93D" />
            <circle cx="96.5" cy="87" r="3" fill="#1A1A1A" />
            <circle cx="138.5" cy="87" r="3" fill="#1A1A1A" />
            {/* Heavy exasperated eyelids */}
            <rect x="89" y="76" width="20" height="8" fill="#1A1A1A" />
            <rect x="131" y="76" width="20" height="8" fill="#1A1A1A" />
            {/* Tiny deadpan pixel mouth under screen */}
            <path d="M113 100 Q120 97 127 100" stroke="#FBF9F4" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}

        {mood === 'espresso' && (
          <g>
            {/* Determined caffeinated brows */}
            <path d="M87 74 Q99 69 110 75" stroke="#FFD93D" strokeWidth="3" strokeLinecap="round" />
            <path d="M130 75 Q141 69 153 74" stroke="#FFD93D" strokeWidth="3" strokeLinecap="round" />
            {/* Focused bright eyes */}
            <rect x="91" y="80" width="16" height="12" rx="3" fill="#FFD93D" />
            <rect x="133" y="80" width="16" height="12" rx="3" fill="#FFD93D" />
            <circle cx="101" cy="86" r="3" fill="#1A1A1A" />
            <circle cx="143" cy="86" r="3" fill="#1A1A1A" />
            {/* Slight satisfied smirk */}
            <path d="M112 99 Q121 103 130 98" stroke="#FFD93D" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {mood === 'proud' && (
          <g>
            {/* Happy curved CRT eyes (^ ^) */}
            <path d="M90 88 Q99 76 108 88" stroke="#FFD93D" strokeWidth="4" strokeLinecap="round" />
            <path d="M132 88 Q141 76 150 88" stroke="#FFD93D" strokeWidth="4" strokeLinecap="round" />
            {/* Pixel blush cheeks */}
            <rect x="84" y="93" width="9" height="4" rx="1.5" fill="#FF3D2E" />
            <rect x="147" y="93" width="9" height="4" rx="1.5" fill="#FF3D2E" />
            {/* Proud grin */}
            <path d="M111 98 Q120 105 129 98" stroke="#FBF9F4" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {mood === 'lost' && (
          <g>
            {/* Giant ? on left eye, O on right eye */}
            <text
              x="99"
              y="95"
              textAnchor="middle"
              fill="#FF3D2E"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="24"
              fontWeight="900"
            >
              ?
            </text>
            <circle cx="141" cy="86" r="8" stroke="#FFD93D" strokeWidth="3.5" />
            <circle cx="141" cy="86" r="2.5" fill="#FFD93D" />
            {/* Squiggly confused mouth */}
            <path d="M110 101 Q115 97 120 101 T130 101" stroke="#FBF9F4" strokeWidth="2.3" strokeLinecap="round" />
          </g>
        )}

        {/* === CURLED HANDLEBAR WIRE MUSTACHE === */}
        <g>
          {/* Left mustache curl */}
          <path
            d="M120 113 C112 106 101 107 95 113 C90 118 82 118 81 112 C80 108 85 107 87 110"
            stroke="#1A1A1A"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right mustache curl */}
          <path
            d="M120 113 C128 106 139 107 145 113 C150 118 158 118 159 112 C160 108 155 107 153 110"
            stroke="#1A1A1A"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Center brass mustache rivet */}
          <circle cx="120" cy="113" r="3" fill="#FFD93D" stroke="#1A1A1A" strokeWidth="2" />
        </g>

        {/* === TILTED RED ITALIAN ARTISAN BERET === */}
        <g transform="rotate(-6 120 44)">
          <path
            d="M68 48 C64 28 96 22 124 24 C156 26 176 34 172 48 Z"
            fill="#FF3D2E"
            stroke="#1A1A1A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Beret brim band */}
          <path d="M72 48 H168" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" />
          {/* Highlight arc */}
          <path d="M88 33 Q115 28 140 31" stroke="#FBF9F4" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        </g>
      </g>
    </svg>
  );
}
