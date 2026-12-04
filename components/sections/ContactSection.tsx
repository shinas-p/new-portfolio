'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  Globe,
} from 'lucide-react';
import { CONTACT_DATA } from '@/data/portfolio';
import { Asterisk, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionArt } from '@/components/illustrations/SectionArt';
import { BrutalistButton } from '@/components/ui/BrutalistButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = CONTACT_DATA.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="panel split contact">
      <Scallops color="red" align="left" />
      <Asterisk className="top-star purple-text" parallaxSpeed={0.35} />

      <div className="intro">
        <div className="contact-back-wrap" data-reveal-up="">
          <BrutalistButton variant="white" href="/">
            <ArrowLeft size={18} strokeWidth={2.75} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </BrutalistButton>
        </div>
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title={
            <>
              Let’s
              <br />
              Connect!
            </>
          }
          subtitle="Great things start with a conversation."
        />
        <SectionArt kind="mail" />
      </div>

      <div className="stack contact-stack" data-stagger-cards="">
        <article className="brutal numbered lime contact-card" data-stagger-card="">
          <span className="number white" aria-hidden="true">
            <Mail size={24} strokeWidth={2.5} />
          </span>
          <div className="contact-card-body">
            <h3>EMAIL ME</h3>
            <div className="contact-email-row">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="contact-link"
              >
                {CONTACT_DATA.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`copy-btn ${copied ? 'is-copied' : ''}`}
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
              >
                {copied ? (
                  <>
                    <Check size={15} strokeWidth={3} aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} strokeWidth={2.5} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </article>

        <article className="brutal numbered peach contact-card" data-stagger-card="">
          <span className="number white" aria-hidden="true">
            <MessageCircle size={24} strokeWidth={2.5} />
          </span>
          <div className="contact-card-body">
            <h3>WHATSAPP</h3>
            <a
              href={CONTACT_DATA.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-action-link"
            >
              <span>Let’s have a conversation</span>
              <ArrowUpRight size={18} strokeWidth={2.75} aria-hidden="true" />
            </a>
          </div>
        </article>

        <article className="brutal numbered pink contact-card" data-stagger-card="">
          <span className="number white" aria-hidden="true">
            <Globe size={24} strokeWidth={2.5} />
          </span>
          <div className="contact-card-body">
            <h3>GITHUB &amp; LINKEDIN</h3>
            <p className="contact-sub">Explore my professional journey</p>
            <div className="social">
              <a
                href={CONTACT_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
                <ArrowUpRight size={15} strokeWidth={2.75} aria-hidden="true" />
              </a>
              <a
                href={CONTACT_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
                <ArrowUpRight size={15} strokeWidth={2.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        <article className="brutal numbered lavender contact-card" data-stagger-card="">
          <span className="number white" aria-hidden="true">
            <MapPin size={24} strokeWidth={2.5} />
          </span>
          <div className="contact-card-body">
            <h3>BASED IN</h3>
            <p className="contact-location">{CONTACT_DATA.location}</p>
          </div>
        </article>
        <p className="contact-caption">{CONTACT_DATA.caption}</p>
      </div>
    </section>
  );
}
