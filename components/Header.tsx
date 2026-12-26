'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';

const links = [['work', 'Work'], ['about', 'About'], ['expertise', 'Expertise'], ['contact', 'Contact']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [light, setLight] = useState(false);
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light');
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.hero, section[id]').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const theme = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch {}
    setLight(!light);
  };
  return (
    <header className="nav"><div className="dock">
      <a className="logo" href="#top" aria-label="Back to top">HA</a>
      <nav>{links.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id}>
          {active === id && <motion.span layoutId="pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
          <span>{label}</span></a>))}</nav>
      <button className="icon" onClick={toggle} aria-label={light ? 'Use dark theme' : 'Use light theme'}>
        <motion.span key={String(light)} initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }}>{light ? <Moon size={18} /> : <Sun size={18} />}</motion.span></button>
      <button className="icon burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button>
    </div>
    <AnimatePresence>{open && (
      <motion.div className="sheet" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} onClick={() => setOpen(false)}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}<ArrowUpRight size={18} /></a>)}
      </motion.div>)}</AnimatePresence></header>
  );
}
