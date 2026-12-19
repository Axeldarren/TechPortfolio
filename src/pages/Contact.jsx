import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useToast } from '../hooks/use-toast';
import { profile } from '../data';
import SocialLinks from '../components/SocialLinks';

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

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
        title: "Rate limit reached",
        description: "You've sent 3 messages today. Please try back tomorrow or email me directly.",
        variant: "destructive",
      });
      return;
    }

    setSending(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      recentSubmissions.push(now);
      try {
        localStorage.setItem('portfolio-email-history', JSON.stringify(recentSubmissions));
      } catch { /* A storage failure does not affect delivery. */ }

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out, I'll get back to you soon.",
      });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('FAILED...', err);
      toast({
        title: "Couldn't send message",
        description: "Please try again later or email me directly.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="page contact">
      <div>
        <h1>Get in touch</h1>
        <p>Have a question about my work or a project in mind? Send me a message.</p>
        <div className="contacts">
          <a href={'mailto:' + profile.email}><Mail />{profile.email}</a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle />WhatsApp</a>
          <span><MapPin />{profile.location}</span>
        </div>
        <SocialLinks extended />
      </div>
      <form onSubmit={submit}>
        <label>Name
          <input required autoComplete="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </label>
        <label>Email
          <input type="email" required autoComplete="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Message
          <textarea required rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
        </label>
        <button className="btn primary" type="submit" disabled={sending}>
          <Send /> {sending ? 'Sending…' : 'Send message'}
        </button>
      </form>
    </section>
  );
}
