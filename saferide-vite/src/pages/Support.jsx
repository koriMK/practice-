import { useState } from 'react';
import { ChevronDown, ChevronUp, Phone, Mail, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Support = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How do I request a designated driver?",
      answer: "Simply open the SafeRide app, enter your pickup location, select 'Designated Driver' service, and confirm your request. A verified driver will be assigned to you within minutes."
    },
    {
      question: "Are all drivers background checked?",
      answer: "Yes, all SafeRide drivers undergo comprehensive background checks, license verification, and safety training before being approved to drive on our platform."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept M-Pesa, credit/debit cards, and cash payments. M-Pesa is our preferred method for quick and secure transactions."
    },
    {
      question: "Can I track my driver in real-time?",
      answer: "Absolutely! Once your driver is assigned, you can track their location in real-time through the app and receive updates on their estimated arrival time."
    },
    {
      question: "What if I need to cancel my ride?",
      answer: "You can cancel your ride through the app. Cancellation fees may apply depending on how close the driver is to your location."
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--gray-50)' }}>
      <section style={{ background: 'var(--primary)', color: 'white', padding: '4rem 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>How Can We Help?</h1>
          <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Get support, find answers, or contact our team</p>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' }}>
          
          {/* FAQ Section */}
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Frequently Asked Questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {faqs.map((faq, index) => (
                <div key={index} className="card" style={{ padding: '1rem' }}>
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  >
                    <span style={{ fontWeight: '500', color: 'var(--gray-900)' }}>{faq.question}</span>
                    {openFAQ === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {openFAQ === index && (
                    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', color: 'var(--gray-600)' }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Contact Us</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <Phone size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Call Us</h3>
                <p style={{ color: 'var(--gray-600)', marginBottom: '0.5rem' }}>24/7 Support Hotline</p>
                <p style={{ fontWeight: '500', color: 'var(--primary)' }}>+254 700 000 000</p>
              </div>

              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <Mail size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Email Us</h3>
                <p style={{ color: 'var(--gray-600)', marginBottom: '0.5rem' }}>Get help via email</p>
                <p style={{ fontWeight: '500', color: 'var(--primary)' }}>support@saferide.co.ke</p>
              </div>

              <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <MessageCircle size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Live Chat</h3>
                <p style={{ color: 'var(--gray-600)', marginBottom: '1rem' }}>Chat with our support team</p>
                <Button size="sm">Start Chat</Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Send us a Message</h3>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: 'var(--gray-700)', marginBottom: '0.5rem' }}>Name</label>
                  <input type="text" style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', outline: 'none' }} placeholder="Your name" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: 'var(--gray-700)', marginBottom: '0.5rem' }}>Email</label>
                  <input type="email" style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', outline: 'none' }} placeholder="your@email.com" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: 'var(--gray-700)', marginBottom: '0.5rem' }}>Subject</label>
                  <select style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', outline: 'none' }}>
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                    <option>Driver Application</option>
                    <option>Safety Concern</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: 'var(--gray-700)', marginBottom: '0.5rem' }}>Message</label>
                  <textarea rows="4" style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', outline: 'none', resize: 'vertical' }} placeholder="How can we help you?"></textarea>
                </div>
                <Button style={{ width: '100%' }}>Send Message</Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};