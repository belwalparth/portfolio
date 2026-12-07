import { Download, Github, Mail, MapPin, GraduationCap, BookOpen, Code2, Layers, Cpu, Search, Database, Terminal, FlaskConical } from 'lucide-react';
import { profile } from '@/lib/profile';
import { PortfolioHeader, BackgroundChat } from './components/portfolio-controls';
import { JourneyRail } from './components/journey-rail';
import { SelectedProjects } from './components/selected-projects';
import { NyayaProject } from './components/nyaya-project';

const skills = [
  { title: 'Languages', icon: Code2, items: ['Python', 'TypeScript', 'SQL', 'Java', 'C++'] },
  { title: 'Full-stack development', icon: Layers, items: ['Next.js', 'FastAPI', 'REST APIs', 'Pydantic', 'PostgreSQL'] },
  { title: 'Machine learning & data', icon: Cpu, items: ['Pandas', 'NumPy', 'Scikit-learn', 'PyTorch', 'Classification', 'Precision', 'Recall', 'F1'] },
  { title: 'LLMs & applied AI', icon: Terminal, items: ['LLM APIs', 'Prompt engineering', 'Structured outputs', 'Tool calling', 'Context engineering', 'LLM evaluation'] },
  { title: 'Retrieval & AI topics', icon: Search, items: ['RAG', 'Embeddings', 'Chunking', 'Semantic search', 'Vector retrieval', 'pgvector', 'Citations'] },
  { title: 'Deployment & databases', icon: Database, items: ['Docker', 'Vercel', 'Neon', 'Git', 'DBMS'] },
  { title: 'Testing & developer tools', icon: FlaskConical, items: ['Pytest', 'Vitest', 'Playwright', 'Claude Code', 'MCP', 'GitHub'] },
  { title: 'Computer science', icon: BookOpen, items: ['Data structures & algorithms', 'Object-oriented programming'] },
];

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <PortfolioHeader/>
    <main id="main">
      <section className="hero container" aria-labelledby="intro-title">
        <div className="hero-meta"><span className="eyebrow">PARTH BELWAL</span><span className="location"><MapPin size={14}/> Nainital, India</span></div>
        <div className="hero-content"><div><p className="hero-kicker">ENGINEERING · SOFTWARE · APPLIED AI</p><h1 id="intro-title">Building AI.<br/><em>Starting with the problem.</em></h1><p className="hero-description">I’m Parth, a BITS Pilani graduate building applied AI and full-stack software. My flagship project, Nyaya AI, makes Indian legal information easier to explore across six areas of everyday life, with plain-language explanations and official sources.</p><div className="hero-actions"><a className="button primary" href="#nyaya">Explore my flagship project</a><a className="button secondary" href={profile.resume} download><Download size={16}/> Resume</a><a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="Parth on GitHub"><Github size={21}/></a></div></div>
          <div className="journey-map" aria-label="Journey overview"><div className="map-orbit" aria-hidden="true"/><span className="map-label">THE PATH SO FAR</span><ol><li><a href="#foundation"><span className="map-year">2021–25</span><span className="map-node"/><strong>Engineering foundations</strong></a></li><li><a href="#perspective"><span className="map-year">2025–26</span><span className="map-node"/><strong>A wider perspective</strong></a></li><li className="map-current"><a href="#nyaya"><span className="map-year">NOW</span><span className="map-node"/><strong>Nyaya AI · Flagship</strong></a></li><li><a href="#work"><span className="map-year">MORE</span><span className="map-node"/><strong>Learning by building</strong></a></li></ol><span className="map-footnote">Every chapter adds something.</span></div>
        </div>
        <div className="hero-foot"><span>BITS PILANI ’25 / ELECTRONICS & INSTRUMENTATION</span><span>Open to AI engineering opportunities</span></div>
      </section>

      <NyayaProject/>

      <div id="journey" className="journey-layout container">
        <JourneyRail/>
        <div className="journey-chapters">
          <section id="foundation" className="chapter" aria-labelledby="foundation-title"><div className="chapter-marker"><GraduationCap size={18}/></div><div className="chapter-meta"><span className="eyebrow">THE FOUNDATION</span><span>2021 — 2025</span></div><h2 id="foundation-title">Learning to think<br/><em>in systems.</em></h2><p className="chapter-intro">A B.E. in Electronics and Instrumentation at BITS Pilani. An engineering foundation, followed by a closer look at technology’s place in the world.</p>
            <div className="education-strip"><span className="education-monogram" aria-hidden="true">B</span><div><h3>BITS Pilani</h3><p>B.E. Electronics & Instrumentation</p></div><span className="subtle-label">CLASS OF 2025</span></div>
            <p className="education-award">Merit-cum-Need Scholarship recipient.</p>
            <article className="research-card"><div className="research-heading"><span className="eyebrow">UNDERGRADUATE THESIS</span><span>JAN–MAY 2025</span></div><h3>Electric vehicles.<br/>An Indian context.</h3><p>Research into emerging EV technologies and India’s growth and sustainability goals: battery systems, autonomous driving, smart grids, and vehicle-to-grid.</p><div className="research-diagram" aria-label="Research connects technology, infrastructure, and policy"><span>Technology</span><i aria-hidden="true"/><span>Infrastructure</span><i aria-hidden="true"/><span>Policy</span></div><p className="research-result">Compared India with three international markets to examine charging, supply-chain, and policy barriers.</p></article>
          </section>

          <section id="perspective" className="chapter" aria-labelledby="perspective-title"><div className="chapter-marker"><BookOpen size={18}/></div><div className="chapter-meta"><span className="eyebrow">THE WIDER LENS</span><span>JUL 2025 — OCT 2026</span></div><h2 id="perspective-title">A different kind<br/><em>of preparation.</em></h2><p className="chapter-intro">I took a career break to pursue the Indian Foreign Service through UPSC. Sustained study brought a deeper interest in sociology, governance, and public policy.</p><div className="upsc-milestone"><div><span className="eyebrow">UPSC CIVIL SERVICES · 2026</span><h3>Qualified Prelims.<br/>Appeared for Mains.</h3></div><div className="milestone-rings" aria-hidden="true"><span/><span/><span/></div></div><p className="chapter-reflection">Studying governance made me more interested in how people navigate institutions. Nyaya brings that interest into my software work: start with a concrete question, inspect the evidence, and be explicit about what it cannot establish.</p></section>

          <section id="work" className="chapter" aria-labelledby="work-title"><div className="chapter-marker active-marker"><Code2 size={18}/></div><div className="chapter-meta"><span className="eyebrow">THE WORK</span><span>BUILDING NOW</span></div><h2 id="work-title">Ideas become clearer<br/><em>when you build them.</em></h2><p className="chapter-intro">Alongside Nyaya, a deployed task board and a fraud-detection study explore dependable state, validated model output, and the cost of different kinds of errors.</p><SelectedProjects/></section>

        </div>
      </div>

      <section id="skills" className="section container skills" aria-labelledby="skills-title"><div className="section-heading"><div><span className="eyebrow">THE TOOLKIT</span><h2 id="skills-title">More ways<br/><em>to solve a problem.</em></h2></div><p>Skills and technical topics from my resume.<br/>Project stories show how I’ve applied them.</p></div><div className="skill-grid">{skills.map(({title,icon:Icon,items})=><article className="skill-group" key={title}><div className="skill-heading"><Icon size={18}/><h3>{title}</h3></div><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></section>

      <section id="about" className="personal-section container"><span className="eyebrow">OUTSIDE THE WORK</span><p>Bansuri. Books. Current affairs.<br/><em>There’s always more to learn.</em></p><div className="personal-tags"><span>Indian bamboo flute</span><span>Sociology</span><span>Public policy & governance</span></div></section>
      <section id="contact" className="contact section container"><div><span className="eyebrow">THE NEXT CONVERSATION</span><h2>Let’s build<br/><em>something useful.</em></h2><p>Seeking AI engineering opportunities.<br/>Available to join immediately.</p><a className="button primary" href={`mailto:${profile.email}`}><Mail size={17}/> Get in touch</a></div><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <span>@belwalparth</span></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>Parth Belwal</span></a><a href={profile.resume} download>Resume <span>Download PDF</span></a></div></section>
      <BackgroundChat/>
    </main>
    <footer className="footer container"><span>© {new Date().getFullYear()} Parth Belwal</span><a href="/Parth-Belwal-Profile.pdf" download>LinkedIn profile PDF</a><a href="#main">Back to top</a></footer>
  </>;
}
