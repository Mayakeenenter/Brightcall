import React, { useState } from 'react';
import { INDUSTRY_USE_CASES } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckIcon,
  GraduationCapIcon,
  HeadphonesIcon,
  LandmarkIcon,
  TrendingUpIcon,
} from './Icons';

const INDUSTRY_ICONS = {
  'real-estate': BuildingIcon,
  'sales-teams': TrendingUpIcon,
  'customer-support': HeadphonesIcon,
  'financial-services': LandmarkIcon,
  education: GraduationCapIcon,
};

export default function UseCasesSection({ onOpenConsultation }) {
  const [activeId, setActiveId] = useState(INDUSTRY_USE_CASES[0].id);
  const [ref, isVisible] = useReveal();

  const current =
    INDUSTRY_USE_CASES.find((item) => item.id === activeId) || INDUSTRY_USE_CASES[0];

  return (
    <section
      id="use-cases"
      ref={ref}
      className="section section--white"
      aria-labelledby="use-cases-heading"
    >
      <div className="container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Business use cases
          </div>
          <h2 id="use-cases-heading" className="section-title">
            Practical voice automation{' '}
            <span className="section-title-accent">across key industries.</span>
          </h2>
          <p className="section-subtitle">
            See how teams in real estate, sales, support, financial services, and
            education use Brightcall to connect faster and keep every follow-up clear.
          </p>
        </div>

        <div
          className={`usecases-tabs reveal ${isVisible ? 'is-visible' : ''}`}
          role="tablist"
          aria-label="Business Industries"
        >
          {INDUSTRY_USE_CASES.map((item) => {
            const Icon = INDUSTRY_ICONS[item.id] || BuildingIcon;
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${item.id}`}
                className={`usecase-tab ${isSelected ? 'usecase-tab--active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className={`usecase-stage reveal-left reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}
        >
          <div>
            <div className="usecase-stage__industry">{current.label}</div>
            <h3 className="usecase-stage__title">{current.headline}</h3>
            <p className="usecase-stage__summary">{current.summary}</p>

            <ul className="usecase-stage__bullets">
              {current.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="check-badge">
                    <CheckIcon size={12} />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={onOpenConsultation}
            >
              Discuss a {current.label.toLowerCase()} workflow
              <ArrowRightIcon size={15} />
            </button>
          </div>

          <div
            className="usecase-mockup"
            aria-label={`Illustrative ${current.label} Workflow`}
          >
            <div className="usecase-mockup__header">
              <span className="usecase-mockup__title">{current.mockup.title}</span>
              <div className="usecase-mockup__meta">
                <span className="usecase-mockup__channel">{current.mockup.channel}</span>
                <span className="illustrative-badge">Illustrative</span>
              </div>
            </div>

            <div className="usecase-timeline" key={current.id}>
              {current.mockup.steps.map((step) => (
                <div key={step.code} className="usecase-timeline__item">
                  <span className="usecase-timeline__step">{step.code}</span>
                  <div>
                    <div className="usecase-timeline__label">{step.label}</div>
                    <div className="usecase-timeline__detail">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
