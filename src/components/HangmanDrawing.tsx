import { motion } from 'motion/react';

interface HangmanDrawingProps {
  remainingAttempts: number;
}

export default function HangmanDrawing({ remainingAttempts }: HangmanDrawingProps) {
  const mistakes = 7 - remainingAttempts;

  // Animation variants for organic lines growing
  const drawVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const scaleUpVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 200, damping: 15 },
    },
  };

  return (
    <div className="flex justify-center items-center p-5 bg-white/80 rounded-3xl border border-emerald-100/60 shadow-lg shadow-emerald-950/5 w-full max-w-[260px] aspect-square mx-auto relative overflow-hidden" id="hangman-drawing-card">
      {/* Soft natural cozy sky gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-teal-50/30 to-amber-50/20 pointer-events-none" />
      
      {/* Decorative friendly clouds in the background */}
      <div className="absolute top-4 left-4 w-8 h-4 bg-white/60 rounded-full blur-[1px] opacity-70" />
      <div className="absolute top-10 right-6 w-12 h-5 bg-white/60 rounded-full blur-[1px] opacity-70" />

      <svg
        viewBox="0 0 200 220"
        className="w-full h-full max-h-[200px] relative z-10"
        id="hangman-svg"
      >
        {/* Step 1: Wooden Tree Trunk & Base (Warm Brown) */}
        {mistakes >= 1 && (
          <g id="step-tree-trunk">
            {/* Trunk Base */}
            <motion.path
              d="M 15 205 Q 35 200 55 205"
              stroke="#854d0e"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Main Vertical Trunk */}
            <motion.path
              d="M 35 205 Q 30 110 40 35"
              stroke="#854d0e"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Soft decorative moss/grass at base */}
            <motion.path
              d="M 10 205 C 20 195, 30 195, 40 205"
              fill="#86efac"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
            />
          </g>
        )}

        {/* Step 2: Spreading Wooden Branch & Sprouting Leaves */}
        {mistakes >= 2 && (
          <g id="step-tree-branch">
            {/* Horizontal Branch reaching over the swing */}
            <motion.path
              d="M 37 40 Q 95 35 155 45"
              stroke="#854d0e"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Supportive diagonal branch joint */}
            <motion.path
              d="M 36 75 Q 55 60 70 42"
              stroke="#854d0e"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Cute leafy sprouts on branch */}
            <motion.path
              d="M 65 37 C 60 30, 70 25, 75 37 C 80 25, 90 30, 85 37 Z"
              fill="#4ade80"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            <motion.path
              d="M 115 39 C 110 32, 120 27, 125 39 Z"
              fill="#22c55e"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
          </g>
        )}

        {/* Step 3: Cute Vine Ropes dangling down (Soft Green / Natural Fiber rope look) */}
        {mistakes >= 3 && (
          <g id="step-vines" className="stroke-emerald-600/80">
            {/* Left Vine Rope */}
            <motion.path
              d="M 95 40 Q 98 80 95 125"
              strokeWidth="3.5"
              strokeDasharray="4 2"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Right Vine Rope */}
            <motion.path
              d="M 145 42 Q 142 80 145 125"
              strokeWidth="3.5"
              strokeDasharray="4 2"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Cute little swing base wood plank */}
            <motion.path
              d="M 85 125 Q 120 128 155 125"
              stroke="#a16207"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
          </g>
        )}

        {/* Step 4: Cute Lime Mascot "라임이" Body & Sprout Leaf */}
        {mistakes >= 4 && (
          <g id="step-lime-body">
            {/* Glowing Lime head body */}
            <motion.circle
              cx="120"
              cy="105"
              r="24"
              fill="#7cec6c"
              stroke="#43b833"
              strokeWidth="3"
              initial="hidden"
              animate="visible"
              variants={scaleUpVariants}
            />
            {/* Tiny sprout leaf on top of head */}
            <motion.path
              d="M 120 81 Q 123 70 128 65 C 135 65, 135 75, 125 78 Z"
              fill="#22c55e"
              stroke="#15803d"
              strokeWidth="1.5"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Small brown stem */}
            <motion.path
              d="M 120 82 L 120 78"
              stroke="#713f12"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Step 5: Expressive Mascot Face (Cheeks, Happy/Worried/Dizzy Eyes based on mistakes) */}
        {mistakes >= 5 && (
          <g id="step-lime-face" className="fill-slate-800">
            {/* Rosy blush cheeks (always pink & adorable!) */}
            <motion.circle cx="106" cy="112" r="3.5" fill="#f472b6" opacity="0.8" initial={{ scale: 0 }} animate={{ scale: 1 }} />
            <motion.circle cx="134" cy="112" r="3.5" fill="#f472b6" opacity="0.8" initial={{ scale: 0 }} animate={{ scale: 1 }} />

            {/* Dynamic Eyes & Mouth styling based on remaining lives */}
            {mistakes === 5 ? (
              // 5 Mistakes: Slightly surprised / concerned face
              <g id="expression-concerned">
                {/* O_O eyes */}
                <circle cx="112" cy="103" r="3" />
                <circle cx="128" cy="103" r="3" />
                {/* Sparkle highlights */}
                <circle cx="113.5" cy="101.5" r="1" fill="white" />
                <circle cx="129.5" cy="101.5" r="1" fill="white" />
                {/* Small o mouth */}
                <circle cx="120" cy="112" r="2.5" fill="none" stroke="#1e293b" strokeWidth="2" />
              </g>
            ) : mistakes === 6 ? (
              // 6 Mistakes: Nervous / sweaty face
              <g id="expression-nervous">
                {/* Flat nervous eyes */}
                <path d="M 109 104 L 115 104" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 125 104 L 131 104" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
                {/* Nervous sweat droplet on face */}
                <motion.path
                  d="M 134 94 Q 131 98 131 101 C 131 104, 134 104, 134 101 Z"
                  fill="#38bdf8"
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
                {/* Wobbly wavy mouth */}
                <path d="M 116 113 Q 120 110 124 113" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
              </g>
            ) : mistakes >= 7 ? (
              // 7 Mistakes (Game Over): Adorable dizzy face (+_+)
              <g id="expression-dizzy">
                {/* Left eye X */}
                <path d="M 109 100 L 115 106 M 115 100 L 109 106" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
                {/* Right eye X */}
                <path d="M 125 100 L 131 106 M 131 100 L 125 106" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
                {/* Sweat drip */}
                <path d="M 103 94 Q 100 98 100 101 C 100 104, 103 104, 103 101 Z" fill="#38bdf8" />
                {/* Sad cute curved mouth */}
                <path d="M 116 114 Q 120 109 124 114" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </g>
            ) : (
              // Normal state (< 5 mistakes): Blissful, happy & beaming smile!
              <g id="expression-happy">
                {/* Cute laughing curved eyes (^^) */}
                <path d="M 108 105 Q 112 99 116 105" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 124 105 Q 128 99 132 105" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                {/* Cute open smiling mouth */}
                <path d="M 116 112 Q 120 118 124 112 Z" fill="#b91c1c" stroke="#1e293b" strokeWidth="1.5" />
              </g>
            )}
          </g>
        )}

        {/* Step 6: Little green leaf-arms holding swing & dangling legs */}
        {mistakes >= 6 && (
          <g id="step-lime-limbs" className="stroke-[#43b833] strokeWidth-3 strokeLinecap-round" fill="none">
            {/* Left Hand holding swing rope */}
            <motion.path
              d="M 102 110 Q 95 110 95 116"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Right Hand holding swing rope */}
            <motion.path
              d="M 138 110 Q 145 110 145 116"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            {/* Dangling little green legs */}
            <motion.path
              d="M 112 128 L 110 138"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
            <motion.path
              d="M 128 128 L 130 138"
              initial="hidden"
              animate="visible"
              variants={drawVariants}
            />
          </g>
        )}

        {/* Step 7: A cute warning/alarm light, blooming pink flowers, or sweat droplets */}
        {mistakes >= 7 && (
          <g id="step-decorations">
            {/* Floating worried exclamation sign near Lime */}
            <motion.g
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              transform="translate(155, 75)"
            >
              {/* Cute speech bubble/warning circle */}
              <circle cx="10" cy="10" r="12" fill="#ef4444" />
              <text x="10" y="14" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                !
              </text>
            </motion.g>
            
            {/* A cute little fallen petal or leaf at bottom to symbolize time running out */}
            <path
              d="M 130 200 C 135 195, 145 195, 140 200 Z"
              fill="#fb7185"
              opacity="0.9"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
