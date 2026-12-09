import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Editorial scroll-triggered reveal wrapper (respects prefers-reduced-motion automatically via MotionConfig)
 */
export function RevealBlock({ children, delay = 0, className = '', yOffset = 22 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Top hair-thin scroll progress indicator across long storytelling pages
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#0070F3] origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Subtle desktop-only cursor aura for interactive exhibition feel without blocking input
 */
export function DesktopCursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia?.('(pointer: fine)');
    const mqMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mqPointer?.matches || mqMotion?.matches) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="hidden xl:block fixed top-0 left-0 w-7 h-7 rounded-full border border-[#0070F3]/45 pointer-events-none z-[55] transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0)`,
      }}
      aria-hidden="true"
    />
  );
}
