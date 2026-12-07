import { Github } from 'lucide-react';
import { profile } from '@/lib/profile';

export function SelectedProjects() {
  return <div className="project-collection">
        <article className="project" aria-labelledby="kanban-title">
          <div className="project-visual kanban-visual">
            <div className="visual-toolbar"><span className="mini-brand">k.</span><span>From an idea to done</span><span className="visual-label">WORKFLOW SKETCH</span></div>
            <div className="board-sketch" aria-label="Illustration of a Kanban workflow, not a live board">
              {[
                { name: 'To do', cards: ['Define the task', 'Map the workflow'] },
                { name: 'In progress', cards: ['Build with intent'] },
                { name: 'Done', cards: ['Validate the change', 'Save with confidence'] },
              ].map(column => <div className="sketch-column" key={column.name}><div className="column-title">{column.name}<span>{column.cards.length}</span></div>{column.cards.map((card, i) => <div className="sketch-card" key={card}><span className={`card-line line-${i}`}/><strong>{card}</strong><div className="sketch-lines"><i/><i/></div></div>)}</div>)}
            </div>
            <div className="visual-caption"><span>Natural language, structured changes.</span><span>Validate → Save</span></div>
          </div>
          <div className="project-body"><div className="project-meta"><span>FULL-STACK APPLICATION</span><span className="badge">Live</span></div><h3 id="kanban-title">A Kanban board that<br/>understands the task.</h3><p>Create, edit, and move tasks by hand or through a natural-language assistant. The engineering challenge: letting a model change a board while protecting the work already saved.</p><div className="tags"><span>FastAPI</span><span>Next.js</span><span>PostgreSQL</span><span>LLM APIs</span></div>
            <details className="project-story"><summary>Behind the build <span className="expand-icon" aria-hidden="true"/></summary><div className="story-content"><h4>The problem</h4><p>A task board needs dependable state, even when a model proposes the edits.</p><h4>The approach</h4><p>A five-column board combines a Next.js interface with FastAPI, Google sign-in, and PostgreSQL. The assistant turns requests into structured operations checked with Pydantic.</p><h4>The key decision</h4><p>Validate proposed changes and check the board revision before saving. Invalid output and conflicting edits should leave saved work intact.</p><h4>The result</h4><p>A deployed application with 471 passing tests documented across backend, frontend, and browser suites. The repository explains the checks and their limits.</p><h4>The takeaway</h4><p>The useful part of an assistant is the whole path from a request to a safe, saved change.</p></div></details>
            <div className="project-links"><a className="button primary" href={profile.kanbanDemo} target="_blank" rel="noreferrer">Try the board</a><a className="source-link" href={profile.kanbanRepo} target="_blank" rel="noreferrer"><Github size={16}/> Source & documentation</a></div>
          </div>
        </article>
        <article className="project fraud-project" aria-labelledby="fraud-title">
          <div className="project-visual fraud-visual"><div className="visual-toolbar"><span>MODEL EVALUATION</span><span className="visual-label">HELD-OUT TEST SET</span></div><div className="fraud-stat"><strong>1.67<span>%</span></strong><p>of transactions in the dataset were fraudulent.</p></div><div className="metric-grid"><div><strong>29.99%</strong><span>Precision</span></div><div><strong>31.31%</strong><span>Recall</span></div><div><strong>0.3063</strong><span>F1 score</span></div></div><div className="visual-caption"><span>139,992 test transactions</span><span>Threshold: 0.15</span></div></div>
          <div className="project-body"><div className="project-meta"><span>MACHINE LEARNING</span><span className="badge neutral">Notebook</span></div><h3 id="fraud-title">When accuracy<br/>isn’t the whole story.</h3><p>Credit card fraud detection on 699,960 transactions. A study of what happens when the rare cases matter most, and why precision and recall tell a more useful story than accuracy.</p><div className="tags"><span>Python</span><span>Pandas</span><span>Scikit-learn</span><span>Model evaluation</span></div>
            <details className="project-story"><summary>Behind the analysis <span className="expand-icon" aria-hidden="true"/></summary><div className="story-content"><h4>The problem</h4><p>Fraud makes up just 1.67% of the data. Predicting the majority class can look accurate while missing the cases that matter.</p><h4>The approach</h4><p>Compare Logistic Regression and Random Forest using stratified splits, median imputation, scaling, and three-fold cross-validation. Choose the decision threshold using validation F1.</p><h4>The result</h4><p>At a 0.15 threshold, Logistic Regression identified 732 of 2,338 fraud cases and incorrectly flagged 1,709 legitimate transactions in the held-out set.</p><h4>The limitation</h4><p>This is a learning baseline, with substantial missed fraud and false alarms. It uses a random split and numeric features; temporal validation, imbalance handling, and business costs remain areas for improvement.</p><h4>The takeaway</h4><p>A model’s usefulness depends on the errors it makes, not just one headline score.</p></div></details>
            <div className="project-links"><a className="button secondary" href={profile.fraudRepo} target="_blank" rel="noreferrer"><Github size={16}/> Explore the analysis</a></div>
          </div>
        </article>

  </div>;
}
