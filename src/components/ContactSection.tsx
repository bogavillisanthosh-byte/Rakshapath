import { useState } from 'react';
import { Check, ExternalLink, Mail, Phone, Clock } from 'lucide-react';
import { DEFENCE_CONTACTS } from '../data/careerGuidanceData';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

const INQUIRIES_STORAGE_KEY = 'rakshapath_inquiries_v1';

function loadInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('B.Tech & Engineering Entry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [inquiries, setInquiries] = useState<SavedInquiry[]>(loadInquiries);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and question.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    const entry: SavedInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const next = [entry, ...inquiries].slice(0, 5);
    setInquiries(next);
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }

    setError(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-[#F8F6F1]">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="max-w-2xl border-b border-[#E2DDD3] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#78716C]">
            07. Services Contact &amp; Helpdesks
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-medium tracking-tight text-[#1C1917] lg:text-[2.25rem]">
            Official recruiting contacts and student guidance
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            For verified application status, document doubts, and medical queries, contact
            the official service helpdesk directly or note your question below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Official Recruiting Directory */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-medium text-[#1C1917]">
              Official Defence Service Helpdesks
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DEFENCE_CONTACTS.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col justify-between rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-5"
                >
                  <div>
                    <h4 className="font-display text-lg font-medium text-[#1C1917]">
                      {entry.service}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                      {entry.office}
                    </p>

                    <div className="mt-4 space-y-2 text-xs text-[#1C1917]">
                      <p className="flex items-center gap-2 font-mono tabular-nums">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#1B3B2B]" />
                        <span>{entry.phone}</span>
                      </p>
                      <p className="flex items-center gap-2 break-all text-[#57534E]">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#1B3B2B]" />
                        <span>{entry.email}</span>
                      </p>
                      <p className="flex items-center gap-2 text-[#78716C]">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        <span>{entry.hours}</span>
                      </p>
                    </div>
                  </div>

                  <a
                    href={entry.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 border-t border-[#EFECE4] pt-3 text-xs font-medium text-[#1B3B2B] hover:underline"
                  >
                    {entry.portal}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* Student Guidance Inquiry Form */}
          <div className="lg:col-span-5">
            <div className="rounded-md border border-[#E2DDD3] bg-[#FFFFFF] p-6">
              <h3 className="font-display text-xl font-medium text-[#1C1917]">
                Ask a Career Question
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                Save your inquiry locally in this browser for your counselling checklist
                (no external server submission required).
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1C1917]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Arjun Kumar"
                    className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#D6CEBE] bg-[#F8F6F1] px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1C1917]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#D6CEBE] bg-[#F8F6F1] px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#1C1917]">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-md border border-[#D6CEBE] bg-[#F8F6F1] px-3 py-2 text-sm text-[#1C1917] focus:border-[#1B3B2B] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    <option>B.Tech &amp; Engineering Entry</option>
                    <option>NDA / TES / Navy Eligibility</option>
                    <option>Retirement Time &amp; Pension Terms</option>
                    <option>Agniveer Selection &amp; Rallies</option>
                    <option>Medical / Nursing (AFMC &amp; MNS)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1C1917]">
                    Your Question
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about stream choice, retirement time, or academy preparation..."
                    className="mt-1.5 w-full rounded-md border border-[#D6CEBE] bg-[#F8F6F1] px-3 py-2 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1B3B2B] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#991B1B]">
                    {error}
                  </p>
                )}

                {submitted && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B3B2B]"
                  >
                    <Check className="h-4 w-4" />
                    Saved to your local inquiry log below.
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[42px] w-full rounded-md bg-[#1B3B2B] px-4 py-2.5 text-sm font-medium text-[#F8F6F1] transition-colors duration-150 hover:bg-[#142D20]"
                >
                  Save Inquiry
                </button>
              </form>

              {inquiries.length > 0 && (
                <div className="mt-6 border-t border-[#EFECE4] pt-4">
                  <h4 className="text-xs font-semibold text-[#78716C]">
                    Your Saved Questions ({inquiries.length})
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {inquiries.map((inq) => (
                      <li
                        key={inq.id}
                        className="rounded border border-[#EFECE4] bg-[#F8F6F1] p-3 text-xs"
                      >
                        <div className="flex items-center justify-between text-[#78716C]">
                          <span className="font-medium text-[#1C1917]">{inq.topic}</span>
                          <span className="font-mono tabular-nums">{inq.createdAt}</span>
                        </div>
                        <p className="mt-1 text-[#57534E]">{inq.message}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
