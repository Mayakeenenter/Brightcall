import React, { useEffect, useState } from 'react';
import { KEEN_CONTACT_URL } from '../data/brightcallData';
import { ArrowRightIcon, CloseIcon } from './Icons';

export default function ConsultationModal({ isOpen, initialTopic, onClose }) {
  const [formState, setFormState] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    solution: initialTopic || 'AI Voice Agents & Speed To Lead',
    crm: 'Bitrix24',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setFormState((prev) => ({ ...prev, solution: initialTopic }));
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Brightcall.ai Consultation Request — ${formState.company || formState.fullName}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formState.fullName}\nCompany: ${formState.company}\nEmail: ${formState.email}\nPhone: ${formState.phone}\nPrimary Interest: ${formState.solution}\nCurrent CRM: ${formState.crm}\nNotes: ${formState.notes}`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setSubmitted(false);
          onClose();
        }
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <div className="product-card__kicker">KEEN Enterprises × Brightcall.ai</div>
            <h3 id="consult-modal-title" className="modal-title">
              Book a Free Consultation
            </h3>
            <p className="modal-subtitle">
              Tell us about your lead workflow and CRM setup. Our implementation team in
              Dubai will coordinate a tailored Brightcall.ai walkthrough.
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close consultation modal"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {submitted ? (
          <div>
            <div className="form-notice">
              <strong>Your consultation details are prepared.</strong> Send them directly
              to our KEEN Enterprises specialists via email or continue on our official
              contact page.
            </div>

            <div className="modal-actions" style={{ marginTop: '20px' }}>
              <a
                href={`mailto:nady@keenenter.com?cc=Hala@keenenter.com&subject=${mailtoSubject}&body=${mailtoBody}`}
                className="btn btn--primary btn--sm"
              >
                Send via Email
                <ArrowRightIcon size={14} />
              </a>
              <a
                href={KEEN_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                Open KEEN Contact Page
              </a>
            </div>
          </div>
        ) : (
          <form className="consult-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="consult-name">Full Name *</label>
                <input
                  id="consult-name"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formState.fullName}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="consult-company">Company Name *</label>
                <input
                  id="consult-company"
                  name="company"
                  type="text"
                  required
                  placeholder="Company or organization"
                  value={formState.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="consult-email">Work Email *</label>
                <input
                  id="consult-email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formState.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="consult-phone">Phone Number *</label>
                <input
                  id="consult-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+971 50 000 0000"
                  value={formState.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="consult-solution">Brightcall.ai Focus</label>
                <select
                  id="consult-solution"
                  name="solution"
                  value={formState.solution}
                  onChange={handleChange}
                >
                  <option value="AI Voice Agents">AI Voice Agents</option>
                  <option value="Speed To Lead">Speed To Lead</option>
                  <option value="Smart Dialer">Smart Dialer</option>
                  <option value="AI Voice Agents & Speed To Lead">
                    Full Platform Walkthrough
                  </option>
                  <option value="CRM & API Integration">CRM &amp; API Integration</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="consult-crm">Current CRM / System</label>
                <select
                  id="consult-crm"
                  name="crm"
                  value={formState.crm}
                  onChange={handleChange}
                >
                  <option value="Bitrix24">Bitrix24</option>
                  <option value="HubSpot">HubSpot</option>
                  <option value="Salesforce">Salesforce</option>
                  <option value="Zoho">Zoho</option>
                  <option value="Pipedrive">Pipedrive</option>
                  <option value="Custom / Other">Custom / Other</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="consult-notes">Project Goals (Optional)</label>
              <textarea
                id="consult-notes"
                name="notes"
                rows={3}
                placeholder="Share your target use case, call volume, or CRM integration needs..."
                value={formState.notes}
                onChange={handleChange}
              />
            </div>

            <div className="modal-actions">
              <a
                href={KEEN_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                Visit keenenter.com/contact
              </a>
              <button type="submit" className="btn btn--primary btn--sm">
                Continue Consultation
                <ArrowRightIcon size={14} />
              </button>
            </div>
          </form>
        )}

        <div className="direct-contact-strip">
          <span>
            Dubai Office: <a href="tel:+97145460363">+971 4 546 0363</a>
          </span>
          <span>
            Email: <a href="mailto:nady@keenenter.com">nady@keenenter.com</a>
          </span>
        </div>
      </div>
    </div>
  );
}
