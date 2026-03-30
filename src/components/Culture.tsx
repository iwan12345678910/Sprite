import { motion } from 'motion/react';

const cultureItems = [
  {
    title: "Street Courts",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop",
    tag: "Basketball"
  },
  {
    title: "Underground Beats",
    image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9af?q=80&w=800&auto=format&fit=crop",
    tag: "Music"
  },
  {
    title: "City Lights",
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=800&auto=format&fit=crop",
    tag: "Lifestyle"
  }
];

export default function Culture() {
  return (
    <section id="culture" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="font-display text-5xl md:text-7xl uppercase italic tracking-tighter">
              The <span className="text-sprite-green">Culture</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-md text-lg">
              More than a drink. It's a lifestyle. From the courts to the studio, we fuel the creators.
            </p>
          </div>
          <button className="mt-6 md:mt-0 text-sprite-green font-bold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2 group">
            See All Stories
            <span className="group-hover:translate-x-2 transition-transform">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cultureItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative h-[500px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
              <img 
                src={item.image} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full bg-gradient-to-t from-black/90 to-transparent">
                <span className="inline-block px-3 py-1 bg-sprite-green text-black text-xs font-bold uppercase tracking-widest rounded-full mb-3">
                  {item.tag}
                </span>
                <h3 className="font-display text-3xl uppercase italic tracking-wide group-hover:text-sprite-green transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
