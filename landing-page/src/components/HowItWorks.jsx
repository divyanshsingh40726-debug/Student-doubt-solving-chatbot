import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Choose Subject',
    description: 'Pick from Math, Science, Coding, or any topic you want to master.',
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
        <path d="M8 7h8M8 11h5"/>
      </svg>
    ),
    gradient: 'from-purple-500 to-violet-600',
  },
  {
    number: '02',
    title: 'Select Difficulty',
    description: 'Set your comfort level — Beginner, Intermediate, or Advanced.',
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10M18 20V4M6 20v-4"/>
      </svg>
    ),
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    number: '03',
    title: 'Ask Questions',
    description: 'Type your doubt and get instant, detailed, concept-based explanations.',
    icon: (
      <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        <path d="M9 10h6M9 14h3"/>
      </svg>
    ),
    gradient: 'from-cyan-500 to-teal-500',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 lg:py-36">
      <div className="section-divider mb-28" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold tracking-widest uppercase gradient-text">How It Works</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            Three steps to{' '}
            <span className="gradient-text">mastery</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Start learning in under 30 seconds — no setup, no hassle.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
        >
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-px">
            <div className="w-full h-full bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-cyan-500/40" />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={stepVariants}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Step number ring */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white mb-8 shadow-xl relative z-10`}
                style={{
                  boxShadow: `0 10px 40px ${
                    i === 0
                      ? 'rgba(139, 92, 246, 0.3)'
                      : i === 1
                      ? 'rgba(59, 130, 246, 0.3)'
                      : 'rgba(6, 182, 212, 0.3)'
                  }`,
                }}
              >
                {step.icon}
              </motion.div>

              {/* Step number */}
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-3">
                Step {step.number}
              </span>

              <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
