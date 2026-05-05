export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-display font-bold tracking-tighter">
          ETHER<span className="text-brand">.</span>
        </div>
        
        <div className="text-gray-500 text-xs font-medium uppercase tracking-[0.2em]">
          © 2024 Design & Built with ❤️ by Ether
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest">Privacy</a>
          <a href="#" className="text-xs font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest">Terms</a>
        </div>
      </div>
    </footer>
  );
}
