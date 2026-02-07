export default function HeroIllustration() {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-200 dark:border-amber-900/50">
        <img
          src="/assets/generated/inclusive-hero.dim_1600x900.png"
          alt="Inclusive celebration illustration"
          className="w-full h-auto"
          style={{ aspectRatio: '16/9' }}
        />
      </div>
    </div>
  );
}
