'use client';

import { useEffect, useState } from 'react';

const chapters = [
  { id: 'nyaya', label: 'Nyaya AI', date: 'Flagship' },
  { id: 'foundation', label: 'Foundation', date: '2021–25' },
  { id: 'perspective', label: 'Perspective', date: '2025–26' },
  { id: 'work', label: 'The work', date: 'Now' },
];

export function JourneyRail() {
  const [active, setActive] = useState('foundation');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-10% 0px -55% 0px', threshold: 0 });
    for (const chapter of chapters) {
      const element = document.getElementById(chapter.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  return <nav className="journey-rail" aria-label="Journey chapters"><span className="rail-heading">THE JOURNEY</span><ol>{chapters.map(chapter => <li key={chapter.id}><a href={`#${chapter.id}`} aria-current={active === chapter.id ? 'location' : undefined} onClick={() => setActive(chapter.id)}><span className="rail-node"/><span><small>{chapter.date}</small><strong>{chapter.label}</strong></span></a></li>)}</ol><span className="rail-footnote">Explore each chapter.</span></nav>;
}
