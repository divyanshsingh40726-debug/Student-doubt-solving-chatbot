import { motion } from 'framer-motion';

export default function CallToAction() {
  return (
    <section id="cta" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="section-divider mb-28" />

      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none">
        <div className="absolute inset-0 bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute inset-16 bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-[2rem] p-10 sm:p-16 text-center relative overflow-hidden"
        >
          {/* Inner glow border */}
          <div className="absolute inset-0 rounded-[2rem] p-px bg-gradient-to-br from-purple-500/20 via-transparent to-blue-500/20 pointer-events-none" />

          {/* Decorative grid dots */}
          <div className="absolute top-6 right-6 grid grid-cols-3 gap-1.5 opacity-20">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase gradient-text mb-6">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Start Today
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Start Learning{' '}
            <span className="gradient-text-warm">Smarter</span>
            <br />
            Today
          </h2>

          <p className="text-lg text-gray-400 max-w-lg mx-auto mb-10 leading-relaxed">
            Join thousands of students who are already transforming the way they learn with AI-powered tutoring.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="/chat"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gradient text-white font-semibold px-10 py-4 rounded-2xl text-lg shadow-xl shadow-purple-500/25 w-full sm:w-auto text-center"
            >
              Get Started Free
              <svg className="inline-block ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </motion.a>
            <motion.a
              href="/chat"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="glass hover:bg-white/10 text-gray-300 hover:text-white font-medium px-10 py-4 rounded-2xl text-lg transition-all duration-300 w-full sm:w-auto text-center"
            >
              Schedule a Demo
            </motion.a>
          </div>

          {/* Trust signal */}
          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-gray-500">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            No credit card required · Free forever for students
          </div>
        </motion.div>
      </div>
    </section>
  );
}
