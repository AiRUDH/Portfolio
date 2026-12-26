interface MarqueeProps {
  items: readonly string[];
  reverse?: boolean;
}

export function Marquee({ items, reverse = false }: MarqueeProps) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className={reverse ? 'marquee-inner marquee-reverse' : 'marquee-inner'}>
        {items.map((item, idx) => (
          <span className="mq-item" key={`a-${idx}`}>
            {item}
          </span>
        ))}
        {items.map((item, idx) => (
          <span className="mq-item" key={`b-${idx}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
