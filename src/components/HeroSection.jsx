import React from 'react';
import { ASSET_PATHS } from '../data/brightcallData';
import {
  ArrowRightIcon,
  DatabaseIcon,
  PhoneCallIcon,
  ZapIcon,
} from './Icons';

const WAVEFORM_HEIGHTS = [
  34, 62, 48, 86, 60, 78, 42, 94, 58, 74, 40, 88, 68, 52, 82, 44, 72, 92, 56, 76, 38, 84, 64, 46, 70, 50, 66, 36,
];

export default function HeroSection({ onOpenConsultation }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__layout">
        <div className="hero__content">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Official Partnership • KEEN Enterprises × Brightcall.ai
          </div>

          <h1 id="hero-heading" className="hero__title">
            Transform Every Customer Interaction Into an{' '}
            <span className="hero__title-accent">Opportunity.</span>
          </h1>

          <p className="hero__description">
            KEEN Enterprises partners with Brightcall.ai to help businesses automate
            customer conversations, accelerate lead response, and improve sales
            productivity through AI-powered voice communication.
          </p>

          <div className="hero__cta-group">
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={onOpenConsultation}
            >
              Book a Free Consultation
              <ArrowRightIcon size={17} />
            </button>
            <a href="#products" className="btn btn--secondary btn--lg">
              Explore Brightcall Solutions
            </a>
          </div>

          <div className="partner-lockup" aria-label="Official Partnership Lockup">
            <span className="partner-lockup__label">
              Implementation &amp; Integration Partner
            </span>
            <div className="partner-lockup__logos">
              <img
                src={ASSET_PATHS.keenLogo}
                alt="KEEN Enterprises"
                className="partner-lockup__keen"
                width="112"
                height="28"
              />
              <span className="partner-lockup__divider" aria-hidden="true" />
              <img
                src={ASSET_PATHS.brightcallBlueSvg}
                alt="Brightcall.ai"
                className="partner-lockup__brightcall"
                width="118"
                height="26"
              />
            </div>
          </div>
        </div>

        {/* Hero Visual: AI Voice Communication Command Console */}
        <div className="hero-visual" aria-label="Brightcall.ai Voice Communication Dashboard Preview">
          <div className="floating-chip floating-chip--top">
            <span className="floating-chip__icon">
              <ZapIcon size={16} />
            </span>
            <div>
              <div className="floating-chip__title">Speed To Lead Trigger</div>
              <div className="floating-chip__sub">New web inquiry → Call initiated</div>
            </div>
          </div>

          <div className="console-frame">
            <div className="console-topbar">
              <div className="console-topbar__left">
                <div className="console-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <img
                  src={ASSET_PATHS.brightcallProvidedDark}
                  alt="Brightcall.ai"
                  className="console-logo-provided"
                  width="98"
                  height="20"
                />
              </div>
              <span className="console-status-pill">
                <span className="pulse-dot" aria-hidden="true" />
                AI Voice Active
              </span>
            </div>

            <div className="console-body">
              <div className="active-call-card">
                <div className="active-call-card__header">
                  <div className="caller-identity">
                    <div className="caller-avatar">
                      <PhoneCallIcon size={18} />
                    </div>
                    <div>
                      <div className="caller-title">Inbound Lead Qualification</div>
                      <div className="caller-subtitle">AI Voice Agent • Inquiry Routing</div>
                    </div>
                  </div>
                  <span className="call-tag">WORKFLOW ACTIVE</span>
                </div>

                <div className="waveform" aria-hidden="true">
                  {WAVEFORM_HEIGHTS.map((height, index) => (
                    <span
                      key={index}
                      className="waveform__bar"
                      style={{
                        height: `${height}%`,
                        animationDelay: `${index * 90}ms`,
                      }}
                    />
                  ))}
                </div>

                <div className="transcript-snippet">
                  “Thank you for contacting us. I can confirm your requirements and
                  coordinate a consultation slot with our specialist team right away.”
                </div>
              </div>

              <div className="console-split">
                <div className="console-mini-card">
                  <div className="console-mini-card__label">
                    <PhoneCallIcon size={13} />
                    Smart Dialer Queue
                  </div>
                  <div className="console-mini-card__value">Outbound Follow-Up</div>
                  <div className="console-mini-card__meta">
                    Prioritized calling queue with outcome tracking
                  </div>
                </div>

                <div className="console-mini-card">
                  <div className="console-mini-card__label">
                    <DatabaseIcon size={13} />
                    CRM &amp; API Bridge
                  </div>
                  <div className="console-mini-card__value">KEEN Workflow Sync</div>
                  <div className="console-mini-card__meta">
                    Structured lead handoff &amp; activity logging
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="floating-chip floating-chip--bottom">
            <span className="floating-chip__icon">
              <DatabaseIcon size={16} />
            </span>
            <div>
              <div className="floating-chip__title">CRM Connected Workflow</div>
              <div className="floating-chip__sub">Lead capture → Voice call → Follow-up</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
