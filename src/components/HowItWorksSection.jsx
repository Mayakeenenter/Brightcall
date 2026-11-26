import React from 'react';
import { WORKFLOW_STEPS } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import {
  DatabaseIcon,
  InboxIcon,
  PhoneCallIcon,
  WebhookIcon,
} from './Icons';

const STEP_ICONS = {
  'lead-generation': InboxIcon,
  'automated-trigger': WebhookIcon,
  'intelligent-calling': PhoneCallIcon,
  'crm-followup': DatabaseIcon,
};

export default function HowItWorksSection() {
  const [ref, isVisible] = useReveal();
  const [apiRef, apiVisible] = useReveal();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="section section--soft"
      aria-labelledby="how-it-works-heading"
    >
      <div className="container">
        <div className={`section-header section-header--center reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            End-to-End Flow
          </div>
          <h2 id="how-it-works-heading" className="section-title">
            How Brightcall.ai Fits Into Your Lead Workflow
          </h2>
          <p className="section-subtitle">
            From initial customer inquiry to structured CRM follow-up, each stage connects
            cleanly to eliminate response delays and keep sales teams focused.
          </p>
        </div>

        <div className="workflow-track">
          <div className="workflow-line" aria-hidden="true">
            <div className="workflow-line__pulse" />
          </div>

          {WORKFLOW_STEPS.map((item, index) => {
            const IconComponent = STEP_ICONS[item.id] || InboxIcon;
            return (
              <div
                key={item.id}
                className={`workflow-step reveal-left reveal-delay-${index + 1} ${isVisible ? 'is-visible' : ''}`}
              >
                <div className="workflow-step__top">
                  <div className="workflow-step__icon">
                    <IconComponent size={20} />
                  </div>
                  <span className="workflow-step__num">STEP {item.step}</span>
                </div>
                <h3 className="workflow-step__title">{item.title}</h3>
                <p className="workflow-step__desc">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Technical Reference Strip based on Official Brightcall.ai API Documentation */}
        <div
          ref={apiRef}
          className={`api-reference-box reveal-right ${apiVisible ? 'is-visible' : ''}`}
        >
          <div>
            <div className="api-reference-box__eyebrow">Technical Architecture Reference</div>
            <h3 className="api-reference-box__title">
              Trigger Automated Calls Directly From Your Systems
            </h3>
            <p className="api-reference-box__text">
              In addition to supported platform integrations, Brightcall.ai provides a
              REST API endpoint that enables websites, portals, and backend CRM workflows
              to initiate calling workflows programmatically. KEEN Enterprises handles
              secure server-side architecture and credential management during
              implementation.
            </p>
          </div>

          <div className="code-panel" role="region" aria-label="Brightcall API Request Structure Reference">
            <div>
              <span className="code-panel__method">POST</span>{' '}
              https://app.brightcall.ai/rest/v1/ext/add_call_api/
            </div>
            <div>Content-Type: application/json</div>
            <br />
            <div>{'{'}</div>
            <div>
              {'  '}
              <span className="code-panel__key">&quot;widget_key&quot;</span>:{' '}
              <span className="code-panel__val">&quot;%WIDGET_KEY%&quot;</span>,
            </div>
            <div>
              {'  '}
              <span className="code-panel__key">&quot;api_key&quot;</span>:{' '}
              <span className="code-panel__val">&quot;%WIDGET_API_KEY%&quot;</span>,
            </div>
            <div>
              {'  '}
              <span className="code-panel__key">&quot;lc_number&quot;</span>:{' '}
              <span className="code-panel__val">&quot;%LEAD_PHONE%&quot;</span>
            </div>
            <div>{'}'}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
