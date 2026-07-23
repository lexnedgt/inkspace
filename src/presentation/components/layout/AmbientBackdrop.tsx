/**
 * The signature ambient element of InkSpace: two soft, slowly drifting
 * "ink blots" of blurred color sitting behind the glass UI. This is the
 * one deliberately expressive touch in an otherwise restrained interface —
 * a nod to ink diffusing in water, visible through every translucent panel.
 */
export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper dark:bg-ink">
      <div className="absolute -left-32 -top-32 h-[32rem] w-[32rem] animate-blot-drift rounded-full bg-prussian-400/25 blur-[110px] dark:bg-prussian-600/25" />
      <div
        className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] animate-blot-drift rounded-full bg-gold-300/20 blur-[110px] dark:bg-gold-500/10"
        style={{ animationDelay: '-9s' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper/40 dark:to-ink/60" />
    </div>
  );
}
