import Image from "next/image";

export type StagePair = {
  before: { src: string; alt: string; label: string };
  after: { src: string; alt: string; label: string };
};

export default function StageComparison({ pair }: { pair: StagePair }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold text-road-400 mb-2 text-balance">قبل وبعد: مراحل العمل بالصور</h2>
      <p className="text-sm text-asphalt-400 mb-5">
        صور من مواقع عمل مختلفة توضح حالة السطح قبل المرحلة وبعدها، وليست لقطتين للموقع نفسه.
      </p>
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {[pair.before, pair.after].map((image, index) => (
          <figure key={image.src}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 480px"
                className="object-cover"
              />
              <span className="absolute top-3 right-3 rounded-full bg-asphalt-950/85 px-3 py-1 text-xs font-bold text-road-400">
                {index === 0 ? "قبل" : "بعد"}
              </span>
            </div>
            <figcaption className="mt-2 text-xs sm:text-sm text-asphalt-300">{image.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
