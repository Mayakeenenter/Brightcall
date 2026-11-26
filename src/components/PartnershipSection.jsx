import React from 'react';
import { ASSET_PATHS } from '../data/brightcallData';
import { useReveal } from '../hooks/useReveal';
import {
  ArrowDownIcon,
  CheckIcon,
  CpuIcon,
  DatabaseIcon,
  PhoneCallIcon,
} from './Icons';

export default function PartnershipSection() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="partnership"
      ref={ref}
      className="section section--soft"
      aria-labelledby="partnership-heading"
    >
      <div className="container partnership-grid">
        <div className={`partnership-copy reveal-left ${isVisible ? 'is-visible' : ''}`}>
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Strategic partnership
          </div>
          <h2 id="partnership-heading" className="section-title">
            Bringing intelligent communication{' '}
            <span className="section-title-accent">to modern businesses.</span>
          </h2>
          <p>
            Sales and support teams rely on two essentials: structured customer data in
            their CRM and timely, human-first voice communication. When those systems sit
            apart, new inquiries cool down and follow-ups lose context.
          </p>
          <p>
            Through our partnership with <strong>Brightcall</strong>, KEEN Enterprises
            combines CRM implementation, Bitrix24 expertise, workflow automation, and
            custom integration engineering with Brightcall’s AI voice platform.
          </p>

          <ul className="partnership-highlights">
            <li>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>
                Connect customer inquiries directly to automated calling workflows without
                manual dialing delays.
              </span>
            </li>
            <li>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>
                Keep sales teams, CRM records, and AI voice interactions aligned in one
                clear workflow.
              </span>
            </li>
            <li>
              <span className="check-badge">
                <CheckIcon size={12} />
              </span>
              <span>
                Deploy with local implementation guidance, technical architecture support,
                and ongoing consultation from KEEN Enterprises.
              </span>
            </li>
          </ul>
        </div>

        <div
          className={`architecture-card reveal-right reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}
          aria-label="KEEN Enterprises and Brightcall Connected Stack"
        >
          <div className="architecture-card__brandbar">
            <img
              src={ASSET_PATHS.keenLogo}
              alt="KEEN Enterprises"
              height="26"
              style={{ height: '26px', width: 'auto', borderRadius: '4px' }}
            />
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 600,
                color: 'var(--text-muted)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Connected stack
            </span>
            <img
              src={ASSET_PATHS.brightcallBlueSvg}
              alt="Brightcall.ai"
              height="24"
              style={{ height: '24px', minWidth: '108px', width: 'auto' }}
            />
          </div>

          <div className="architecture-layer">
            <div className="architecture-layer__icon">
              <DatabaseIcon size={18} />
            </div>
            <div>
              <h3 className="architecture-layer__title">Customer data &amp; CRM pipelines</h3>
              <p className="architecture-layer__desc">
                Lead capture forms, Bitrix24 and enterprise CRM records, sales stages, and
                team ownership designed by KEEN Enterprises.
              </p>
            </div>
          </div>

          <div className="architecture-connector" aria-hidden="true">
            <ArrowDownIcon size={15} />
          </div>

          <div className="architecture-layer">
            <div className="architecture-layer__icon">
              <CpuIcon size={18} />
            </div>
            <div>
              <h3 className="architecture-layer__title">Integration &amp; automation layer</h3>
              <p className="architecture-layer__desc">
                Configured CRM connectors, webhooks, and REST API triggers passing lead
                context cleanly between systems.
              </p>
            </div>
          </div>

          <div className="architecture-connector" aria-hidden="true">
            <ArrowDownIcon size={15} />
          </div>

          <div className="architecture-layer architecture-layer--accent">
            <div className="architecture-layer__icon">
              <PhoneCallIcon size={18} />
            </div>
            <div>
              <h3 className="architecture-layer__title">Brightcall voice communication</h3>
              <p className="architecture-layer__desc">
                AI Voice Agents, Speed to Lead, and Smart Dialer workflows engaging
                customers and keeping outcomes visible in your CRM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
