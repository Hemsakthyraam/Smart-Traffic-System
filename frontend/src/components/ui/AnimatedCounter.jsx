import { useEffect, useRef, useState } from 'react';

const AnimatedCounter = ({ target = 0, duration = 1800, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(target * eased));
      if (progress < 1) raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export default AnimatedCounter;
