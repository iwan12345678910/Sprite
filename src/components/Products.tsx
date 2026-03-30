import { motion } from 'motion/react';

const products = [
  {
    name: "Sprite Original",
    desc: "The classic lemon-lime refreshment.",
    color: "from-green-400 to-sprite-green",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop"
  },
  {
    name: "Sprite Zero Sugar",
    desc: "Zero sugar, 100% crisp taste.",
    color: "from-gray-400 to-gray-200",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop&grayscale"
  },
  {
    name: "Sprite Cherry",
    desc: "A hit of cherry flavor.",
    color: "from-red-500 to-pink-500",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop&hue=300"
  }
];

export default function Products() {
  return (
    <section id="flavors" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Neon grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display text-5xl md:text-7xl uppercase italic tracking-tighter">
            Pick Your <span className="text-sprite-green">Poison</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative group"
            >
              {/* Glow effect */}
              <div className={`absolute -inset-4 bg-gradient-to-r ${product.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-full`} />
              
              <div className="relative bg-[#111] border border-white/10 rounded-3xl p-8 text-center hover:border-sprite-green/50 transition-colors h-full flex flex-col">
                <div className="relative h-64 mb-8 flex items-center justify-center">
                  <div className={`w-24 h-48 rounded-xl bg-gradient-to-b ${product.color} shadow-2xl transform group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 relative overflow-hidden`}>
                     <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/40 to-transparent w-1/3" />
                     <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-display text-black italic text-xl -rotate-90 origin-center whitespace-nowrap">SPRITE</div>
                  </div>
                </div>
                <h3 className="font-display text-2xl uppercase italic mb-2">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-8 flex-grow">{product.desc}</p>
                <button className="w-full py-3 rounded-full border border-white/20 font-bold uppercase tracking-widest text-sm hover:bg-sprite-green hover:text-black hover:border-sprite-green transition-all">
                  Buy Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
