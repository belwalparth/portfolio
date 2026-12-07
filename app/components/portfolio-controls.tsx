'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Menu, X, MessageCircle } from 'lucide-react';

const CareerChat = dynamic(() => import('./career-chat').then(module => module.CareerChat), {
  loading: () => <p role="status">Loading background chat…</p>,
});
const links = [['#nyaya', 'Nyaya AI'], ['#journey', 'Journey'], ['#work', 'Work'], ['#skills', 'Skills'], ['#contact', 'Contact']];

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  return <header className="header container"><a className="wordmark" href="#main" aria-label="Parth Belwal home">pb<span>.</span></a><nav className="desktop-nav" aria-label="Main navigation">{links.map(([url, label]) => <a href={url} key={url}>{label}</a>)}</nav><button className="mobile-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="mobile-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button><nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" hidden={!open} onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); document.querySelector<HTMLButtonElement>('.mobile-toggle')?.focus(); } }}>{links.map(([url, label]) => <a href={url} key={url} onClick={() => setOpen(false)}>{label}</a>)}</nav></header>;
}

export function BackgroundChat() {
  const [open, setOpen] = useState(false);
  return <section className="background-chat container" aria-label="Optional background chat"><button className="background-toggle" aria-expanded={open} aria-controls="background-chat-panel" onClick={() => setOpen(!open)}><span><MessageCircle size={18}/> Ask about my background <small>Optional AI chat</small></span><span aria-hidden="true">{open ? '−' : '+'}</span></button><div id="background-chat-panel" hidden={!open}>{open && <CareerChat/>}</div></section>;
}
