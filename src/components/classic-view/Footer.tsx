'use client';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-black/40 backdrop-blur-md py-6 md:py-7 relative z-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 text-center">
        <div className="h-px w-24 bg-gradient-to-r from-purple-500/40 via-purple-300/80 to-blue-500/60 rounded-full" />

        <div className="text-xs text-gray-500 md:text-sm">
          <span className="font-medium text-gray-300">
            © {new Date().getFullYear()} Manish Kumar
          </span>
          <span className="mx-2 text-gray-700">•</span>
          <span>All rights reserved.</span>
        </div>

        <div className="text-[11px] md:text-xs tracking-wider uppercase text-gray-500">
          Crafting intelligent experiences where data meets design
        </div>
      </div>
    </footer>
  );
}
