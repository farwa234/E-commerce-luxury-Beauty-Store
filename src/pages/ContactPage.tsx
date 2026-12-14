import { useState } from 'react';
import { ChevronDown, Clock, Mail, MessageCircle, Send } from 'lucide-react';
import { sendContactInquiryEmail } from '../services/emailService';
import { useStore } from '../context/StoreContext';

const FAQ_ITEMS = [
  {
    question: 'How does Cash on Delivery (COD) work across Pakistan?',
    answer:
      'Simply select Cash on Delivery at checkout—no advance payment is required. Our courier partner delivers directly to your doorstep across all major cities and towns in Pakistan, and you pay the exact PKR total in cash upon arrival.',
  },
  {
    question: 'What are the delivery charges and estimated timelines?',
    answer:
      'Standard nationwide delivery is a flat Rs. 250, and shipping is completely FREE on all orders above Rs. 5,000. Orders are dispatched within 24 hours and arrive within 2–4 working days.',
  },
  {
    question: 'Are your skincare formulations suitable for sensitive skin?',
    answer:
      'Yes. All our serums, cleansers, and barrier creams are formulated without parabens, drying alcohols, or artificial dyes. We recommend patch-testing behind the ear before incorporating any new botanical active.',
  },
  {
    question: 'What is your return or damaged-parcel replacement policy?',
    answer:
      'If a glass vessel arrives damaged in transit or you receive an incorrect item, share a photo with our WhatsApp or Concierge email within 48 hours of delivery and we will dispatch a complimentary replacement immediately.',
  },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Product & Routine Advice',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sentNotice, setSentNotice] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setSending(true);
    const result = await sendContactInquiryEmail(form);
    setSending(false);
    setSentNotice(result.message);
    showToast('Concierge Message Sent', result.message, 'info');
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: 'Product & Routine Advice',
      message: '',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <div className="max-w-xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium mb-1.5">
          Client Concierge
        </p>
        <h1 className="font-serif text-3xl sm:text-[2.1rem] font-normal text-[#172335]">
          We Are Here to Help
        </h1>
        <p className="text-sm text-[#172335]/70 mt-2">
          Questions on skin layering, fragrance longevity, or an active Cash on Delivery parcel?
          Reach our atelier specialists anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-5 sm:p-7 space-y-4"
        >
          <h2 className="font-serif text-xl font-medium text-[#172335]">
            Send a Concierge Inquiry
          </h2>

          {sentNotice && (
            <div className="rounded-lg bg-[#E8C9AD]/35 text-[#172335] border border-[#E8C9AD] px-4 py-2.5 text-xs leading-relaxed">
              <strong className="font-semibold">Dispatched:</strong> {sentNotice}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Zara Tariq"
                className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="zara@example.com"
                className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-phone" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                Mobile / WhatsApp (Optional)
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="0300-1234567"
                className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
                Topic
              </label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-3.5 py-2 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
              >
                <option value="Product & Routine Advice">Product &amp; Routine Advice</option>
                <option value="Order Tracking & COD">Order Tracking &amp; COD</option>
                <option value="Fragrance Recommendations">Fragrance Recommendations</option>
                <option value="Gifting & Corporate Sets">Gifting &amp; Corporate Sets</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#172335] mb-1.5">
              Message *
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share your skin goals, scent preferences, or Order ID..."
              className="w-full px-3.5 py-2.5 rounded-md bg-[#FAF6F0] border border-[#E8C9AD] text-sm text-[#172335] focus:outline-none focus:border-[#172335]"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#172335] hover:bg-[#172335]/90 disabled:opacity-65 text-[#FAF6F0] text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-[#E8C9AD]" />
            <span>{sending ? 'Sending...' : 'Send Message'}</span>
          </button>
        </form>

        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#E8C9AD]/45 text-[#172335] rounded-lg border border-[#E8C9AD] p-6 space-y-3">
            <div className="w-9 h-9 rounded-full bg-[#172335] flex items-center justify-center text-[#E8C9AD]">
              <MessageCircle className="w-4 h-4" />
            </div>
            <h3 className="font-serif text-xl font-medium text-[#172335]">
              WhatsApp Client Support
            </h3>
            <p className="text-xs sm:text-[13px] text-[#172335]/75 leading-relaxed">
              Prefer quick guidance on shade matching, scent notes, or COD dispatch updates?
              Message our Pakistan studio desk directly.
            </p>
            <p className="text-sm font-semibold text-[#172335] tabular-nums">
              +92 300 845 1920
            </p>
          </div>

          <div className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#E8C9AD]/45 flex items-center justify-center text-[#172335] shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[#172335]">
                  Customer Care Hours
                </h3>
                <p className="text-xs text-[#172335]/65 mt-1 leading-relaxed">
                  Monday – Saturday: 10:00 AM – 8:00 PM PKT
                  <br />
                  Sunday: 12:00 PM – 6:00 PM PKT
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-[#E8C9AD]/55">
              <div className="w-9 h-9 rounded-full bg-[#E8C9AD]/45 flex items-center justify-center text-[#172335] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[#172335]">
                  Concierge Email
                </h3>
                <p className="text-xs text-[#172335]/65 mt-0.5">
                  concierge@botanical-atelier.pk
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="max-w-3xl mx-auto">
        <div className="text-center mb-7">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#172335]/65 font-medium mb-1">
            Common Questions
          </p>
          <h2 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#172335]">
            Delivery, COD &amp; Care FAQ
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.question}
                className="bg-[#FFFFFF] rounded-lg border border-[#E8C9AD] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg font-medium text-[#172335]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#172335] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-[13px] text-[#172335]/70 leading-relaxed border-t border-[#E8C9AD]/50 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
