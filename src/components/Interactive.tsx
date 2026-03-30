import { motion, useAnimation } from 'motion/react';
import { useState } from 'react';

export default function Interactive() {
  const [cracked, setCracked] = useState(false);
  const controls = useAnimation();

  const handleCrack = async () => {
    if (cracked) return;
    setCracked(true);
    await controls.start({
      scale: [1, 0.9, 1.1, 1],
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.4 }
    });
  };

  return (
    <section className="py-32 bg-sprite-green text-black relative overflow-hidden cursor-crosshair">
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="font-display text-5xl md:text-8xl uppercase italic tracking-tighter mb-8">
          Crack a Cold One
        </h2>
        <p className="text-xl font-medium mb-12 max-w-xl mx-auto">
          Tap the can to release the ultimate refreshment.
        </p>
        
        <div className="relative inline-block" onClick={handleCrack}>
          <motion.div 
            animate={controls}
            className="relative z-20 cursor-pointer"
          >
            <div className="w-32 h-64 bg-black rounded-2xl mx-auto relative overflow-hidden shadow-2xl border-4 border-black">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/20 to-transparent w-1/3" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-sprite-green italic text-4xl -rotate-90">SPRITE</div>
            </div>
          </motion.div>

          {/* Splash particles */}
          {cracked && [...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-3 h-3 bg-white rounded-full z-10"
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{ 
                x: (Math.random() - 0.5) * 400, 
                y: (Math.random() - 0.5) * 400,
                scale: 0,
                opacity: 0
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          ))}
        </div>

        {cracked && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <h3 className="font-display text-3xl uppercase italic mb-4">Ahhhhh.</h3>
            <button className="px-8 py-4 bg-black text-sprite-green font-bold uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-colors">
              Claim Your Reward
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
