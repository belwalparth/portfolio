import { Github, Scale } from 'lucide-react';
import { profile } from '@/lib/profile';

const decisions = [
  {
    title: 'Keep the rule with its context.',
    question: 'How do you search a legal PDF without losing a qualification?',
    approach: 'I split official PDFs into sections and smaller child passages, keeping their parent sections and page metadata. Retrieval can find a focused passage while the answer receives the complete parent provision.',
    reason: 'A page boundary can split a legal rule from the exception that changes its meaning.',
  },
  {
    title: 'Measure before adding complexity.',
    question: 'Would hybrid search actually improve retrieval?',
    approach: 'I compared pgvector semantic search with hybrid retrieval on evaluation queries and selected vector retrieval because it performed better in the measured comparison.',
    reason: 'The choice follows the evidence from this corpus and query set. It is a baseline to revisit as coverage grows.',
  },
  {
    title: 'Make uncertainty part of the answer.',
    question: 'What should happen when the sources cannot support a response?',
    approach: 'I validate source references and quotations before returning citation-grounded answers. The flow can ask for missing facts or return insufficient evidence instead of forcing an answer.',
    reason: 'A valid citation helps a reader inspect the source. It does not, by itself, prove that a legal interpretation is correct.',
  },
];

export function NyayaProject() {
  return <section id="nyaya" className="flagship section container" aria-labelledby="nyaya-title">
    <div className="flagship-heading"><span className="eyebrow"><Scale size={18}/> FLAGSHIP PROJECT</span><span className="badge">Live demo · In progress</span></div>
    <div className="flagship-intro">
      <div><p className="flagship-name">NYAYA AI / INDIAN LEGAL RAG ASSISTANT</p><h2 id="nyaya-title">Nyaya <em>AI</em></h2><p className="flagship-promise">Consumer rights.<br/><em>A clearer starting point.</em></p></div>
      <div className="flagship-context"><p>A faulty product. A refused refund. Before someone can ask a useful legal question, they may need to find the right provision, understand unfamiliar terms, and check which conditions apply.</p><p>I built Nyaya to make official Indian consumer-rights material searchable through everyday questions, with answers tied back to the source.</p><div className="project-links"><a className="button primary" href={profile.nyayaDemo} target="_blank" rel="noreferrer">Explore Nyaya AI</a><a className="source-link" href={profile.nyayaRepo} target="_blank" rel="noreferrer"><Github size={16}/> Nyaya source & decisions</a></div></div>
    </div>

    <div className="nyaya-problem"><span className="eyebrow">MY STARTING POINT</span><h3>The hard part is connecting a person’s question<br/>to evidence they can inspect.</h3><p>I started with a bounded consumer-rights corpus. That gave me a concrete way to examine each step: how documents are split, whether retrieval finds the relevant sections, and what the assistant does when the evidence falls short.</p></div>

    <div className="nyaya-pipeline" role="group" aria-label="How Nyaya turns a question into a sourced response">
      <div><span>PREPARE</span><h3>Official PDFs</h3><p>Sections, parent–child passages and source metadata.</p></div>
      <div><span>RETRIEVE</span><h3>Relevant evidence</h3><p>Embeddings and pgvector search, with complete parent context.</p></div>
      <div><span>RESPOND</span><h3>Sources or uncertainty</h3><p>A cited answer, a clarification, or insufficient evidence.</p></div>
    </div>

    <div className="nyaya-decisions"><div className="nyaya-section-heading"><span className="eyebrow">THE THINKING BEHIND THE BUILD</span><h3>Three decisions that shaped it.</h3></div>{decisions.map(decision => <article className="nyaya-decision" key={decision.title}><div><h4>{decision.title}</h4><p className="decision-question">{decision.question}</p></div><div><p>{decision.approach}</p><p className="decision-reason">{decision.reason}</p></div></article>)}</div>

    <div className="nyaya-evaluation"><span className="eyebrow">EVIDENCE BEHIND THE CHOICE</span><h3>Vector search earned its place.</h3><p>On 24 provisionally supported development questions, the saved vector baseline ranked relevant sections more effectively than the tested equal-weight hybrid approach.</p><table><caption>Retrieval comparison on the same development set</caption><thead><tr><th scope="col">Approach</th><th scope="col">Recall@5</th><th scope="col">MRR@5</th></tr></thead><tbody><tr><th scope="row">Vector baseline</th><td>1.0000</td><td>0.9042</td></tr><tr><th scope="row">Hybrid (RRF)</th><td>0.9583</td><td>0.6299</td></tr></tbody></table><p className="evaluation-note">Recall@5 measures relevant-section coverage in the top five results. MRR@5 measures how early the first relevant result appears. These are retrieval results on a small development set, not legal-answer accuracy or real-world impact.</p><a className="source-link" href={`${profile.nyayaRepo}/blob/main/docs/retrieval.md#actual-zero-api-evaluation`} target="_blank" rel="noreferrer">Inspect the retrieval evaluation</a></div>

    <div className="nyaya-outcome"><div><span className="eyebrow">BUILT SO FAR</span><h3>A working path from<br/>question to source.</h3><p>Official-document ingestion, section-aware retrieval, validated citations, and a published consumer-rights interface. FastAPI and Next.js connect the experience; Docker Compose supports local development.</p><div className="tags"><span>Python</span><span>FastAPI</span><span>PostgreSQL / pgvector</span><span>Next.js</span><span>Docker</span></div></div><div><span className="eyebrow">WHAT I’M STILL WORKING ON</span><h3>Finding evidence is only<br/>part of being useful.</h3><p>In a later local trial, query decomposition recovered more annotated evidence overall, but still failed the incident/privacy question that motivated it. I kept live retrieval unchanged. The next question is how to preserve each user need and constraint through retrieval and answer composition.</p><a className="source-link" href={`${profile.nyayaRepo}/blob/main/docs/retrieval-strategy-comparison.md`} target="_blank" rel="noreferrer">Read the experiment & limitations</a></div></div>
    <p className="nyaya-scope">Current public scope: consumer-rights awareness from a bounded source collection. Broader legal retrieval is experimental and local. Nyaya is in progress; citation checks are engineering safeguards, and legal interpretation still needs review.</p>
  </section>;
}
