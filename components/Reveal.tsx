'use client';
import { motion, MotionConfig } from 'framer-motion';

export default function Reveal({ children, flip, shape }: { children: React.ReactNode; flip: boolean; shape: string }) {
  return <MotionConfig reducedMotion="user"><motion.article className={flip ? 'p flip' : 'p'} data-shape={shape} data-side={flip ? -1 : 1}
    initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .8, ease: [.2, .7, .2, 1] }}>{children}</motion.article></MotionConfig>;
}
