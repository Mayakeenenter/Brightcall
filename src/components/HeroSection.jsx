import React from 'react';
import { ASSET_PATHS } from '../data/brightcallData';
import { ArrowRightIcon } from './Icons';

export default function HeroSection({ onOpenConsultation }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__layout">
        <div className="hero__content">
          {/* Official Co-Branded Partner Lockup (Spread 12 Clear Space >= x) */}
          <div
            className="hero__brand-strip"
            aria-label="KEEN Enterprises and Brightcall Official Partnership"
          >
            <img
              src={ASSET_PATHS.keenLogo}
              alt="KEEN Enterprises"
              className="hero__brand-keen"
              width="112"
              height="28"
              decoding="async"
            />
            <span className="hero__brand-sep" aria-hidden="true" />
            <img
              src={ASSET_PATHS.brightcallBlueSvg}
              alt="Brightcall.ai"
              className="hero__brand-brightcall"
              width="126"
              height="28"
              decoding="async"
            />
          </div>

          <h1 id="hero-heading" className="hero__title">
            Transform every customer interaction{' '}
            <span className="hero__title-accent">into an opportunity.</span>
          </h1>

          <p className="hero__description">
            KEEN Enterprises partners with Brightcall to help businesses automate
            customer conversations, accelerate lead response with Speed to Lead™, and
            improve sales productivity through AI-powered, human-first voice
            communication.
          </p>

          <div className="hero__cta-group">
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={onOpenConsultation}
            >
              Book a free consultation
              <ArrowRightIcon size={17} />
            </button>
            <a href="#products" className="btn btn--secondary btn--lg">
              Explore Brightcall solutions
            </a>
          </div>

          {/* Official Product Suite Pills (Spread 05) */}
          <div className="hero__product-pills" aria-label="Brightcall Product Suite">
            <span className="hero__product-pill">
              <span className="signal-dot" aria-hidden="true" />
              AI Agent
            </span>
            <span className="hero__product-pill">
              <span className="signal-dot" aria-hidden="true" />
              Speed to Lead™
            </span>
            <span className="hero__product-pill">
              <span className="signal-dot" aria-hidden="true" />
              Dialer
            </span>
            <span className="hero__product-pill">
              <span className="signal-dot" aria-hidden="true" />
              CRM Workflows
            </span>
          </div>
        </div>

        {/* Hero Visual: Luminous Brand-Palette Product Story Canvas */}
        <div
          className="hero-visual"
          aria-label="Illustrative Brightcall Voice Communication Flow"
        >
          <div className="signal-chip floating-signal floating-signal--top">
            <span className="signal-dot signal-dot--live" aria-hidden="true" />
            <span>New inquiry · Speed to Lead</span>
          </div>

          <div className="story-canvas">
            <div className="story-canvas__inner">
              <div className="story-canvas__header">
                <img
                  src={ASSET_PATHS.brightcallBlueSvg}
                  alt="Brightcall.ai"
                  className="story-canvas__logo"
                  width="100"
                  height="22"
                  decoding="async"
                />
                <span className="illustrative-badge">Illustrative</span>
              </div>

              {/* Master 02: AI -> Human Handoff Card */}
              <div className="story-card">
                <div className="story-card__top">
                  <span
                    className="signal-chip"
                    style={{ boxShadow: 'none', padding: '5px 11px' }}
                  >
                    <span className="signal-dot signal-dot--live" aria-hidden="true" />
                    Context transferred
                  </span>
                  <span className="story-card__meta-label">AI → human handoff</span>
                </div>

                <h2 className="story-card__title">Incoming conversation</h2>
                <p className="story-card__sub">
                  AI handles the first minute—confirming intent and routing full context
                  to your advisor.
                </p>

                <div className="handoff-row">
                  <div className="handoff-node">
                    <span className="handoff-badge" aria-hidden="true">
                      AI
                    </span>
                    <div className="handoff-text">
                      <div className="handoff-label">Brightcall AI Agent</div>
                      <div className="handoff-meta">Qualified inquiry</div>
                    </div>
                  </div>
                  <span className="handoff-arrow" aria-hidden="true">
                    <ArrowRightIcon size={14} className="" />
                  </span>
                  <div className="handoff-node">
                    <span className="handoff-badge handoff-badge--human" aria-hidden="true">
                      SA
                    </span>
                    <div className="handoff-text">
                      <div className="handoff-label">Sales advisor</div>
                      <div className="handoff-meta">Briefed &amp; connected</div>
                    </div>
                  </div>
                </div>

                <div className="context-tags" aria-label="Transferred Context">
                  <span className="context-tag">Intent: demo</span>
                  <span className="context-tag">CRM: Bitrix24</span>
                  <span className="context-tag">EN / AR</span>
                </div>
              </div>

              {/* Single Conversation Line with Brand Gradient Stroke (Spread 22) */}
              <div className="conversation-line-box" aria-hidden="true">
                <svg
                  className="conversation-line-svg"
                  viewBox="0 0 360 46"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="bcConvLine" x1="12" y1="34" x2="344" y2="12" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0074FF" />
                      <stop offset="55%" stopColor="#00B2FF" />
                      <stop offset="100%" stopColor="#0074FF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 34 C 72 34, 96 10, 176 13 C 242 15, 266 33, 344 12"
                    stroke="url(#bcConvLine)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="34" r="5" fill="#0074FF" />
                  <circle cx="176" cy="13" r="5.5" fill="#00B2FF" stroke="#FFFFFF" strokeWidth="2" />
                  <circle
                    cx="344"
                    cy="12"
                    r="6.5"
                    fill="#F9FF99"
                    stroke="#101B30"
                    strokeWidth="2"
                  />
                </svg>
                <div className="conversation-line-caption">
                  <span className="conversation-step-label">
                    <span className="conversation-step-num">01</span>
                    Lead
                  </span>
                  <span className="conversation-step-label">
                    <span className="conversation-step-num">02</span>
                    Conversation
                  </span>
                  <span className="conversation-step-label">
                    <span className="conversation-step-num">03</span>
                    Next action
                  </span>
                </div>
              </div>

              {/* Deep Pearl Positioning Strip */}
              <div className="story-card story-card--deep">
                <div className="story-card__deep-header">
                  <h2 className="story-card__title" style={{ margin: 0 }}>
                    AI powered. Human first.
                  </h2>
                  <span className="story-card__deep-pill">
                    <span className="signal-dot signal-dot--live" aria-hidden="true" />
                    Live handoff
                  </span>
                </div>
                <p className="story-card__sub">
                  Brightcall connects intent, conversation, and next action—while the
                  moment is still warm.
                </p>
              </div>
            </div>
          </div>

          <div className="signal-chip floating-signal floating-signal--bottom">
            <span className="signal-dot signal-dot--live" aria-hidden="true" />
            <span>CRM updated · Meeting booked</span>
          </div>
        </div>
      </div>
    </section>
  );
}
