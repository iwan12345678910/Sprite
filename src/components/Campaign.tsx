import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Campaign() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 25,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="drops" className="py-24 bg-black relative border-y border-white/10">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-luminosity" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-block px-4 py-1 bg-red-500 text-white text-sm font-bold uppercase tracking-widest rounded-full mb-6 animate-pulse">
            Limited Drop
          </div>
          <h2 className="font-display text-5xl md:text-7xl uppercase italic tracking-tighter mb-6">
            Sprite x <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sprite-green to-blue-500">Creator Collab</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto lg:mx-0">
            Exclusive merch and limited edition cans dropping soon. Only for the real ones.
          </p>
          
          <div className="flex gap-4 justify-center lg:justify-start mb-10">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#111] border border-sprite-green/30 rounded-xl flex items-center justify-center font-display text-3xl md:text-4xl text-sprite-green shadow-[0_0_15px_rgba(0,255,127,0.1)]">
                  {value.toString().padStart(2, '0')}
                </div>
                <span className="text-xs text-gray-500 uppercase tracking-widest mt-2">{unit}</span>
              </div>
            ))}
          </div>

          <button className="w-full sm:w-auto px-10 py-4 bg-white text-black font-display text-xl uppercase italic tracking-widest rounded-full hover:bg-sprite-green transition-colors">
            Notify Me
          </button>
        </div>
        
        <div className="flex-1 relative">
          <motion.div 
            animate={{ y: [-10, 10, -10], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1525268771113-32d9e9021a97?q=80&w=800&auto=format&fit=crop" 
              alt="Campaign"
              className="rounded-2xl shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-sprite-green rounded-full blur-[80px] opacity-30" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-30" />
        </div>
      </div>
    </section>
  );
}
