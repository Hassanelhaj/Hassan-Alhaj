'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, Check, Send } from 'lucide-react';

const email = 'hassangnsa19@gmail.com';
const socials = [
  { name: 'GitHub', href: 'https://github.com/hassanelhaj', Icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/hassan--alhaj', Icon: Linkedin },
  { name: 'Email', href: `mailto:${email}`, Icon: Mail },
];
const topics = ['A project idea', 'Collaboration', 'An opportunity', 'Just saying hello'];
const rise = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: .7 } };

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    location.href = `mailto:${email}?subject=${encodeURIComponent(`${topic} from ${name}`)}&body=${encodeURIComponent(message)}`;
  };
  return (
    <section id="contact" data-shape="globe"><div className="w contact">
      <motion.div {...rise}>
        <h2>Have an idea <em>worth building?</em></h2>
        <p className="lead">I’m always interested in connecting with developers, engineers, and people building meaningful technology.</p>
        <div className="orbit">
          <span className="core">HA</span>
          <div className="ring">{socials.map(({ name, href, Icon }, i) => (
            <div className="sat" key={name} style={{ ['--a' as string]: `${i * 120}deg` }}>
              <a href={href} target="_blank" rel="noopener" aria-label={name} title={name}><Icon size={26} strokeWidth={1.5} /></a>
            </div>))}</div>
        </div>
      </motion.div>
      <motion.form className="compose" onSubmit={send} {...rise}>
        <fieldset><legend>What’s on your mind?</legend>
          {topics.map(t => <button type="button" key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>)}</fieldset>
        <label>Your name<input required value={name} onChange={e => setName(e.target.value)} autoComplete="name" /></label>
        <label>Your message<textarea required rows={4} value={message} onChange={e => setMessage(e.target.value)} /></label>
        <button className="send">Open in your email app <Send size={17} /></button>
        <button type="button" className="copy" onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}>
          {copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Email address copied' : email}</button>
      </motion.form>
    </div></section>
  );
}
