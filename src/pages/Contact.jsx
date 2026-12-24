import PageTitle from '../components/PageTitle';
import { useState } from 'react';
import {
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  UserPlus,
  Users,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useToast } from '../hooks/use-toast';
import { profile } from '../data';
import './contact.css';

const topics = [
  {
    id: 'project',
    label: 'Project Inquiry',
    icon: Briefcase,
    panelTitle: 'PROJECT SPECS',
    fields: [
      {
        key: 'scope',
        label: 'Project Scope',
        options: ['AI Feature / Prototype', 'Full-Stack Web App', 'Mobile App', 'Product Consulting'],
      },
      {
        key: 'timeline',
        label: 'Target Timeline',
        options: ['ASAP (< 1 month)', '1–2 months', '3–6 months', 'Flexible'],
      },
    ],
    placeholder: 'Tell me about your project — goals, timeline, and any technical requirements…',
  },
  {
    id: 'job',
    label: 'Job Opportunity',
    icon: UserPlus,
    panelTitle: 'ROLE DETAILS',
    fields: [
      {
        key: 'scope',
        label: 'Role Type',
        options: ['Product Manager / APM', 'AI Product Ops', 'Full-Stack Engineer', 'Freelance / Contract'],
      },
      {
        key: 'timeline',
        label: 'Work Arrangement',
        options: ['Full-time · Jakarta', 'Hybrid', 'Remote', 'Open to relocate'],
      },
    ],
    placeholder: 'Share a quick note about the role, team, and what you’re building…',
  },
  {
    id: 'collab',
    label: 'Collaboration',
    icon: Users,
    panelTitle: 'COLLABORATION FOCUS',
    fields: [
      {
        key: 'scope',
        label: 'Area',
        options: ['Side Project / Startup', 'Open Source', 'Talk / Webinar', 'Research / Writing'],
      },
      {
        key: 'timeline',
        label: 'Stage',
        options: ['Just an idea', 'Early prototype', 'Live product', 'Event / One-off'],
      },
    ],
    placeholder: 'Tell me what you’d like to build or explore together…',
  },
  {
    id: 'hi',
    label: 'Just Saying Hi',
    icon: MessageSquare,
    placeholder: 'Say hello — or ask about AI product work, Pokémon TCG, guitar, or anything else…',
  },
];

function shortUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function ContactPage() {
  const { toast } = useToast();
  const [topicId, setTopicId] = useState('project');
  const [meta, setMeta] = useState({
    scope: topics[0].fields[0].options[0],
    timeline: topics[0].fields[1].options[1],
  });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const topic = topics.find(t => t.id === topicId) || topics[0];
  const TopicIcon = topic.icon;

  function selectTopic(next) {
    setTopicId(next.id);
    if (next.fields) {
      setMeta({
        scope: next.fields[0].options[0],
        timeline: next.fields[1].options[0],
      });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast({
        title: 'Email copied',
        description: profile.email + ' copied to clipboard.',
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: 'Couldn’t copy automatically',
        description: profile.email,
      });
    }
  }

  const submit = async e => {
    e.preventDefault();

    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    let history = [];
    try {
      history = JSON.parse(localStorage.getItem('portfolio-email-history') || '[]');
    } catch { /* Private browsing may disable storage. */ }
    const recentSubmissions = history.filter(time => now - time < oneDay);

    if (recentSubmissions.length >= 3) {
      toast({
        title: 'Rate limit reached',
        description: "You've sent 3 messages today. Please try back tomorrow or email me directly.",
        variant: 'destructive',
      });
      return;
    }

    setSending(true);

    const headerLines = [`Topic: ${topic.label}`];
    if (topic.fields) {
      headerLines.push(`${topic.fields[0].label}: ${meta.scope}`);
      headerLines.push(`${topic.fields[1].label}: ${meta.timeline}`);
    }
    const structuredMessage = `${headerLines.join('\n')}\n\n${form.message}`;

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          message: structuredMessage,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      recentSubmissions.push(now);
      try {
        localStorage.setItem('portfolio-email-history', JSON.stringify(recentSubmissions));
      } catch { /* A storage failure does not affect delivery. */ }

      toast({
        title: 'Message sent!',
        description: "Thanks for reaching out, I'll get back to you soon.",
      });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('FAILED...', err);
      toast({
        title: "Couldn't send message",
        description: 'Please try again later or email me directly.',
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="page contact-v2">
      <div className="contact-info">
        <span className="contact-eyebrow">Contact</span>
        <PageTitle path="/contact">Let’s Work Together</PageTitle>
        <p className="contact-lead">
          Have a project in mind, a product or engineering role, or a question? Pick a topic and send me a direct message.
        </p>

        <div className="contact-channels">
          <span className="contact-micro">Connect &amp; reach out</span>

          <div className="channel-row">
            <a className="channel-main" href={profile.cv} target="_blank" rel="noreferrer">
              <span className="channel-icon" aria-hidden="true"><FileText size={18} /></span>
              <span className="channel-text">
                <small>Resume / CV</small>
                <b>View CV</b>
              </span>
            </a>
            <a className="channel-action" href={profile.cv} download>
              <Download size={13} /> PDF
            </a>
          </div>

          <div className="channel-row">
            <a className="channel-main" href={'mailto:' + profile.email}>
              <span className="channel-icon" aria-hidden="true"><Mail size={18} /></span>
              <span className="channel-text">
                <small>Email</small>
                <b>{profile.email}</b>
              </span>
            </a>
            <button type="button" className={'channel-action' + (copied ? ' is-copied' : '')} onClick={copyEmail}>
              {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a className="channel-row is-link" href={profile.whatsapp} target="_blank" rel="noreferrer">
            <span className="channel-icon" aria-hidden="true"><MessageCircle size={18} /></span>
            <span className="channel-text">
              <small>WhatsApp</small>
              <b>Chat on WhatsApp</b>
            </span>
          </a>

          <a className="channel-row is-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="channel-icon" aria-hidden="true"><Linkedin size={18} /></span>
            <span className="channel-text">
              <small>LinkedIn</small>
              <b>{shortUrl(profile.linkedin)}</b>
            </span>
          </a>

          <a className="channel-row is-link" href={profile.github} target="_blank" rel="noreferrer">
            <span className="channel-icon" aria-hidden="true"><Github size={18} /></span>
            <span className="channel-text">
              <small>GitHub</small>
              <b>{shortUrl(profile.github)}</b>
            </span>
          </a>

          <a className="channel-row is-link" href={profile.instagram} target="_blank" rel="noreferrer">
            <span className="channel-icon" aria-hidden="true"><Instagram size={18} /></span>
            <span className="channel-text">
              <small>Instagram</small>
              <b>{shortUrl(profile.instagram)}</b>
            </span>
          </a>
        </div>
      </div>

      <form className="contact-form-v2" onSubmit={submit}>
        <fieldset className="topic-field">
          <legend>What brings you here?</legend>
          <div className="topic-grid">
            {topics.map(item => {
              const Icon = item.icon;
              const selected = topicId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={'topic-btn' + (selected ? ' is-active' : '')}
                  aria-pressed={selected}
                  onClick={() => selectTopic(item)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {topic.fields && (
          <div key={topic.id} className="context-panel">
            <div className="context-title">
              <TopicIcon size={14} aria-hidden="true" />
              <span>{topic.panelTitle}</span>
            </div>
            <div className="context-grid">
              {topic.fields.map(field => (
                <label key={field.key}>
                  <span>{field.label}</span>
                  <span className="select-wrap">
                    <select
                      value={meta[field.key]}
                      onChange={e => setMeta(prev => ({ ...prev, [field.key]: e.target.value }))}
                    >
                      {field.options.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    <ChevronDown size={15} className="select-chevron" aria-hidden="true" />
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="form-pair">
          <label>
            <span className="label-row">Your name <em aria-hidden="true">*</em></span>
            <input
              required
              autoComplete="name"
              placeholder="John Doe"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            <span className="label-row">Your email <em aria-hidden="true">*</em></span>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </label>
        </div>

        <label>
          <span className="label-head">
            <span className="label-row">Message <em aria-hidden="true">*</em></span>
            <small className="char-count">{form.message.length} characters</small>
          </span>
          <textarea
            required
            rows={6}
            placeholder={topic.placeholder}
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
        </label>

        <button className="btn primary contact-submit" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <Send size={16} />
        </button>
      </form>
    </section>
  );
}
