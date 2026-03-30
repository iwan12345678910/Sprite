export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display text-3xl tracking-wider text-white uppercase italic opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
          Sprite
        </div>
        
        <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-gray-500">
          <a href="#" className="hover:text-sprite-green transition-colors">Instagram</a>
          <a href="#" className="hover:text-sprite-green transition-colors">TikTok</a>
          <a href="#" className="hover:text-sprite-green transition-colors">Twitter</a>
          <a href="#" className="hover:text-sprite-green transition-colors">YouTube</a>
        </div>
        
        <div className="flex gap-4 text-xs text-gray-600 uppercase tracking-wider">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <span>© 2026 The Coca-Cola Company</span>
        </div>
      </div>
    </footer>
  );
}
