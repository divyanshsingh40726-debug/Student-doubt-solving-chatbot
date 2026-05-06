import { motion } from 'framer-motion';

const features = [
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.4V11h3a3 3 0 0 1 3 3v1.5"/>
        <path d="M8 9.4A4 4 0 1 1 14 6"/>
        <circle cx="12" cy="18" r="4"/>
        <path d="M12 16v4M10 18h4"/>
      </svg>
    ),
    title: 'Smart Concept-Based Learning',
    description: 'AI breaks down complex topics into digestible concepts, building understanding layer by layer — not just memorization.',
    gradient: 'from-purple-500 to-violet-600',
    glow: 'rgba(139, 92, 246, 0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
        <path d="M7 8l3 3-3 3M12 14h5"/>
      </svg>
    ),
    title: 'Multi-Subject Support',
    description: 'Master Mathematics, Science, and Coding with specialized AI models trained on each discipline\'s unique learning patterns.',
    gradient: 'from-blue-500 to-cyan-500',
    glow: 'rgba(59, 130, 246, 0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20h20"/>
        <path d="M5 20V9l3-3 4 6 4-8 3 5v11"/>
        <circle cx="12" cy="8" r="1"/>
      </svg>
    ),
    title: 'Adaptive Difficulty Levels',
    description: 'The AI dynamically adjusts question complexity based on your performance, ensuring you\'re always in the optimal learning zone.',
    gradient: 'from-cyan-500 to-teal-500',
    glow: 'rgba(6, 182, 212, 0.15)',
  },
  {
    icon: (
      <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        <path d="M9 10h.01M15 10h.01M9.5 15a5 5 0 0 0 5 0"/>
      </svg>
    ),
    title: 'Instant Doubt Solving',
    description: 'Get immediate, detailed explanations to any question. No waiting, no scheduling — just ask and understand instantly.',
    gradient: 'from-pink-500 to-purple-500',
    glow: 'rgba(236, 72, 153, 0.15)',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold tracking-widest uppercase gradient-text">Features</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Everything you need to{' '}
            <span className="gradient-text-warm">learn smarter</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Powered by cutting-edge AI, designed with pedagogy at its core.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="group relative glass rounded-3xl p-8 lg:p-10 cursor-default overflow-hidden"
              style={{
                boxShadow: `0 0 0 rgba(0,0,0,0)`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 40px ${feature.glow}, 0 0 80px ${feature.glow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`;
              }}
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"
                style={{ background: `linear-gradient(135deg, ${feature.glow}, transparent 60%)` }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-6 shadow-lg`}>
                  {feature.icon}
                </div>

                <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:gradient-text transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-base">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
