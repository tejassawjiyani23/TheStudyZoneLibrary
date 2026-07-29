import { useEffect, useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageCarouselProps {
  images: string[];
  alt?: string;
  className?: string;
  autoPlayInterval?: number;
}

export function ImageCarousel({
  images,
  alt = "Library image",
  className = "",
  autoPlayInterval = 4000,
}: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      setCurrent(((index % images.length) + images.length) % images.length);
    },
    [images.length],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.touches[0].clientX);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;

    const endX = event.changedTouches[0].clientX;
    const deltaX = endX - touchStartX;

    if (deltaX > 50) {
      prev();
    } else if (deltaX < -50) {
      next();
    }

    setTouchStartX(null);
  };

  useEffect(() => {
    if (isPaused || images.length <= 1) return;
    timerRef.current = setInterval(next, autoPlayInterval);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, next, autoPlayInterval, images.length]);

  if (!images.length) return null;

  return (
    <div
      className={`group relative overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/70 shadow-[0_12px_60px_rgba(0,0,0,0.08)] ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides track */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="min-w-0 w-full shrink-0 grow-0">
            <picture>
              <source type="image/webp" srcSet={`${src.replace(/\.jpeg$|\.jpg$/i, '.webp')} 1600w, ${src.replace(/\.jpeg$|\.jpg$/i, '.webp')} 800w, ${src.replace(/\.jpeg$|\.jpg$/i, '.webp')} 400w`} sizes="(max-width: 640px) 100vw, 50vw" />
              <img
                src={src}
                alt={`${alt} — ${i + 1}`}
                width={1600}
                height={1000}
                className="w-full aspect-[16/10] md:aspect-[16/9] object-cover"
                loading={i === 0 ? "eager" : "lazy"}
                srcSet={`${src} 1600w, ${src} 800w, ${src} 400w`}
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </picture>
          </div>
        ))}
      </div>

      {/* Arrow buttons */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:bg-background/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:bg-background/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 backdrop-blur-sm">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-current={i === current}
              className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                i === current
                  ? "w-6 bg-gold"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

