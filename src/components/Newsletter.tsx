import { ArrowRight } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl md:text-6xl uppercase italic tracking-tighter mb-4">
          Stay in the <span className="text-sprite-green">Loop</span>
        </h2>
        <p className="text-gray-400 mb-10">
          Drop your email to get first access to new flavors, exclusive merch, and underground events. No spam, just the good stuff.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="ENTER YOUR EMAIL" 
            className="flex-1 bg-[#111] border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-sprite-green focus:ring-1 focus:ring-sprite-green transition-all font-bold tracking-wider"
            required
          />
          <button 
            type="submit"
            className="px-8 py-4 bg-sprite-green text-black font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors flex items-center justify-center gap-2 group"
          >
            Sign Up
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
}
