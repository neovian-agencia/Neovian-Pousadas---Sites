import { useEffect, useRef, useState } from 'react';

export interface WordSegment {
  text: string;
  highlight?: boolean;
}

interface WordRevealProps {
  segments: WordSegment[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
  staggerMs?: number;
}

export function WordReveal({
  segments,
  as: Tag = 'h2',
  className = '',
  style,
  immediate = false,
  staggerMs = 38,
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const el = ref.current;
    if (!el) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  const fullText = segments.map((s) => s.text).join(' ');
  let wordCounter = 0;

  return (
    <Tag ref={ref} aria-label={fullText} className={className} style={style}>
      {segments.map((segment, segIdx) => {
        const words = segment.text.split(/\s+/).filter(Boolean);
        return (
          <span
            key={segIdx}
            aria-hidden="true"
            className={segment.highlight ? 'editorial-highlight' : undefined}
          >
            {words.map((word, wIdx) => {
              const delay = wordCounter * staggerMs;
              wordCounter += 1;
              return (
                <span key={`${segIdx}-${wIdx}`} className="inline-block overflow-hidden align-bottom">
                  <span
                    className="inline-block will-change-transform transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 108%, 0)',
                      opacity: visible ? 1 : 0,
                      transitionDelay: `${delay}ms`,
                    }}
                  >
                    {word}
                  </span>
                  <span>&nbsp;</span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
