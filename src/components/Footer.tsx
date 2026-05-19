import { Scissors } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-950 py-12 px-6 border-t border-stone-800 text-stone-500 flex flex-col items-center text-center">
      <div className="mb-6 rounded-full bg-stone-900 p-3 inline-flex items-center justify-center border border-stone-800">
        <Scissors className="w-5 h-5 text-stone-600" />
      </div>
      <h3 className="font-serif text-xl text-stone-400 uppercase tracking-widest mb-6">Lumina</h3>
      <div className="flex gap-6 mb-12 text-sm">
        <a href="#" className="hover:text-stone-300 transition-colors">Instagram</a>
        <a href="#" className="hover:text-stone-300 transition-colors">Tiktok</a>
        <a href="#" className="hover:text-stone-300 transition-colors">Pinterest</a>
      </div>
      <p className="text-xs font-mono">
        © {new Date().getFullYear()} Lumina. All rights reserved.
      </p>
    </footer>
  );
}
