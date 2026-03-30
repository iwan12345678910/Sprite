import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sprite-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="font-display text-3xl tracking-wider text-sprite-green uppercase italic">
              Sprite
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Flavors', 'Culture', 'Drops', 'Shop'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-white hover:text-sprite-green px-3 py-2 rounded-md text-sm font-bold uppercase tracking-widest transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <button className="bg-sprite-green text-black px-6 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-white transition-colors transform hover:scale-105">
              Get Now
            </button>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-sprite-green p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-sprite-dark border-b border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Flavors', 'Culture', 'Drops', 'Shop'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-white hover:text-sprite-green block px-3 py-2 rounded-md text-base font-bold uppercase tracking-widest">
                {item}
              </a>
            ))}
            <button className="w-full mt-4 bg-sprite-green text-black px-6 py-3 rounded-full font-bold uppercase tracking-wider">
              Get Now
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
