import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const chatMessages = [
  {
    type: 'user',
    text: 'Can you explain the Pythagorean theorem?',
    time: '2:14 PM',
  },
  {
    type: 'ai',
    text: "Great question! The Pythagorean theorem states that in a right triangle, the square of the hypotenuse (c) equals the sum of the squares of the other two sides (a and b).\n\n**Formula:** a² + b² = c²\n\nLet me walk you through an example...",
    time: '2:14 PM',
  },
  {
    type: 'user',
    text: 'Can you show me with numbers?',
    time: '2:15 PM',
  },
  {
    type: 'ai',
    text: "Of course! If a = 3 and b = 4:\n\n3² + 4² = 9 + 16 = 25\nc = √25 = **5** ✓\n\nThis is the famous 3-4-5 right triangle! 🎯",
    time: '2:15 PM',
  },
];

export default function ProductPreview() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id="preview" ref={sectionRef} className="relative py-28 lg:py-36 overflow-hidden">
      <div className="section-divider mb-28" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase gradient-text">Preview</span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
            See it in{' '}
            <span className="gradient-text-warm">action</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A beautiful, intuitive chat interface that makes learning feel effortless.
          </p>
        </motion.div>

        {/* Chat mock */}
        <motion.div style={{ y, opacity }} className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-strong rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/20"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-sm text-gray-400 ml-2 font-medium">AI Tutor — Mathematics</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-gray-500">Online</span>
              </div>
            </div>

            {/* Chat messages */}
            <div className="p-6 space-y-5 max-h-[480px] overflow-y-auto">
              {chatMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] ${msg.type === 'user' ? 'order-2' : ''}`}>
                    <div
                      className={`rounded-2xl px-5 py-4 text-sm leading-relaxed whitespace-pre-line ${
                        msg.type === 'user'
                          ? 'chat-bubble-user text-blue-100'
                          : 'chat-bubble-ai text-gray-200'
                      }`}
                    >
                      {msg.type === 'ai' && (
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                            <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
                              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            </svg>
                          </div>
                          <span className="text-xs font-semibold text-purple-300">AI Tutor</span>
                        </div>
                      )}
                      {msg.text}
                    </div>
                    <span className="text-[11px] text-gray-600 mt-1.5 block px-1">
                      {msg.time}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="flex justify-start"
              >
                <div className="chat-bubble-ai rounded-2xl px-5 py-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 rounded-md bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                      <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-purple-300">AI Tutor</span>
                  </div>
                  <div className="flex gap-1.5 py-1">
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 rounded-full bg-purple-400"
                    />
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 rounded-full bg-blue-400"
                    />
                    <motion.span
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 rounded-full bg-cyan-400"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Input bar */}
            <div className="px-6 py-4 border-t border-white/5">
              <div className="glass rounded-2xl flex items-center px-5 py-3 gap-3">
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className="bg-transparent text-sm text-gray-300 placeholder-gray-600 flex-1 outline-none"
                  readOnly
                />
                <button className="w-9 h-9 rounded-xl btn-gradient flex items-center justify-center shrink-0">
                  <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
