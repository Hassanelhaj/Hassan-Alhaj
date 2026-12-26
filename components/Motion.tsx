'use client';
import { motion, useMotionValue, useScroll, useSpring, MotionConfig } from 'framer-motion';
import { useEffect } from 'react';

export function Chrome() {
  const { scrollYProgress } = useScroll();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const spring = { stiffness: 900, damping: 55, mass: .35 };
  const sx = useSpring(x, spring), sy = useSpring(y, spring);
  useEffect(() => {
    const f = (e: PointerEvent) => { if (e.pointerType === 'mouse') { x.set(e.clientX); y.set(e.clientY); } };
    addEventListener('pointermove', f, { passive: true });
    return () => removeEventListener('pointermove', f);
  }, [x, y]);
  return <><motion.div className="bar" style={{ scaleX: scrollYProgress }} /><motion.div className="cursor" style={{ x: sx, y: sy }} /><motion.div className="dot" style={{ x, y }} /></>;
}

export function Tilt({ children }: { children: React.ReactNode }) {
  const rx = useSpring(0), ry = useSpring(0);
  return <MotionConfig reducedMotion="user"><motion.div className="v" style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - .5) * 14); rx.set(((e.clientY - r.top) / r.height - .5) * -14); }}
    onPointerLeave={() => { rx.set(0); ry.set(0); }}>{children}</motion.div></MotionConfig>;
}
