import { motion } from 'framer-motion';

const orbs = [
  { size: 300, color: 'rgba(139, 92, 246, 0.3)', x: '10%', y: '20%', duration: 20 },
  { size: 250, color: 'rgba(59, 130, 246, 0.25)', x: '80%', y: '30%', duration: 25 },
  { size: 200, color: 'rgba(6, 182, 212, 0.2)', x: '60%', y: '70%', duration: 22 },
  { size: 180, color: 'rgba(236, 72, 153, 0.15)', x: '25%', y: '75%', duration: 28 },
  { size: 150, color: 'rgba(139, 92, 246, 0.2)', x: '90%', y: '80%', duration: 18 },
];

export default function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="orb"
          style={{
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
            left: orb.x,
            top: orb.y,
          }}
          animate={{
            x: [0, 30, -20, 15, 0],
            y: [0, -25, 15, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
