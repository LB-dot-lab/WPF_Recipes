export function Banner() {
  return (
    <div className="sticky top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur supports-[backdrop-filter]:bg-black/30">
      <div className="mx-auto max-w-5xl px-4 py-2 text-center text-sm">
        <span className="text-zinc-300">Powered by </span>
        <a
          href="https://wpfcommunity.de"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-wpf-primary hover:underline"
        >
          WPF Community
        </a>
        <span className="text-zinc-300"> — Track meals, learn, and get better results.</span>
      </div>
    </div>
  );
}

