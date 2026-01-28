export default function HeroBackground() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      {/* Main radial glow */}
      <div className="absolute left-1/2 top-[-20%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      {/* Secondary subtle glow */}
      <div className="absolute right-[10%] top-[30%] h-[400px] w-[400px] rounded-full bg-fuchsia-500/10 blur-[140px]" />

      {/* Fade to background */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-background to-background" />
    </div>
  );
}
