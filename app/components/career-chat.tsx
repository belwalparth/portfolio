"use client";

import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Send, MessageCircle } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string };
const suggestions = ['Tell me about the Kanban project.', 'What did the fraud analysis find?', 'Tell me about your career journey.'];

export function CareerChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const controller = useRef<AbortController | null>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => { if (messages.length || busy) end.current?.scrollIntoView({ block: 'nearest' }); }, [messages, busy]);

  async function send(text: string) {
    if (!text.trim() || busy || controller.current) return;
    const next: Message[] = [...messages, { role: 'user', content: text.trim() }];
    const abort = new AbortController();
    controller.current = abort;
    setBusy(true); setError(''); setDraft(''); setMessages(next);
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-19) }), signal: abort.signal });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to get an answer. Please try again.');
      if (typeof data.message !== 'string' || !data.message.trim()) throw new Error('No answer received. Please try again.');
      setMessages([...next, { role: 'assistant', content: data.message }]);
    } catch (failure) {
      if (!abort.signal.aborted) {
        setMessages(messages); setDraft(text);
        setError(failure instanceof Error ? failure.message : 'Unable to connect. Please try again.');
      }
    } finally { controller.current = null; setBusy(false); input.current?.focus(); }
  }

  return <section id="chat" className="career-chat" aria-labelledby="chat-title">
    <div className="chat-intro"><h2 id="chat-title">A little more<br/><em>background.</em></h2><p>Ask about my projects, education, or career. This optional assistant uses my resume and LinkedIn profile.</p><a className="text-link" href="/Parth-Belwal-Resume.pdf" target="_blank" rel="noreferrer">Read my resume</a></div>
    <div className="chat-card">
      <div className="chat-heading"><div className="chat-avatar"><MessageCircle size={21}/></div><div><h3>Background assistant</h3><span>Based on my resume and LinkedIn profile</span></div><button className="chat-reset" aria-label="Start a new chat" disabled={busy || (!messages.length && !error)} onClick={() => { setMessages([]); setError(''); setDraft(''); input.current?.focus(); }}><RotateCcw size={17}/></button></div>
      <div className="chat-messages" role="log" aria-label="Career conversation" aria-live="polite" aria-relevant="additions" tabIndex={0}>
        <div className="chat-message assistant"><span>AI ASSISTANT</span><p>Ask me about Parth’s projects, education, or career. I answer from his resume and LinkedIn profile.</p></div>
        {messages.map((message, i) => <div key={i} className={`chat-message ${message.role}`}><span>{message.role === 'user' ? 'YOU' : 'AI ASSISTANT'}</span><p>{message.content}</p></div>)}
        {busy && <div className="chat-thinking" role="status"><span className="status-dot"/> Thinking about your question…</div>}
        <div ref={end}/>
      </div>
      {!messages.length && <div className="chat-suggestions">{suggestions.map(text => <button key={text} disabled={busy} onClick={() => send(text)}>{text}</button>)}</div>}
      {error && <p role="alert" className="chat-error">{error} Your question is below so you can send it again.</p>}
      <form className="chat-form" onSubmit={event => { event.preventDefault(); void send(draft); }}>
        <label htmlFor="career-question" className="sr-only">Ask about Parth’s career</label>
        <textarea ref={input} id="career-question" rows={2} maxLength={4000} value={draft} disabled={busy} placeholder="Ask about my career…" onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); void send(draft); } }}/>
        <button type="submit" className="chat-send" disabled={busy || !draft.trim()} aria-label="Send question"><Send size={18}/></button>
      </form>
      <p className="chat-disclosure">An AI representation, so answers may be imperfect. Messages are sent to OpenRouter to generate replies. Avoid sharing sensitive information.</p>
    </div>
  </section>;
}
