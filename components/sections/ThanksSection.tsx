import React from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { THANKS_DATA } from '@/data/portfolio';
import { Asterisk, DotMatrix, Scallops } from '@/components/ui/DecorativeShapes';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BrutalistButton } from '@/components/ui/BrutalistButton';

export function ThanksSection() {
  return (
    <section id="thanks" className="panel thanks">
      <Scallops color="green" align="left" />
      <Asterisk className="top-star purple-text" parallaxSpeed={-0.3} />

      <div className="intro thanks-copy">
        <SectionHeading eyebrow="07 / GRATITUDE" title={THANKS_DATA.heading} />
        <p className="thanks-message" data-reveal-up="">
          {THANKS_DATA.message}
        </p>
        <div className="thanks-cta" data-reveal-up="">
          <BrutalistButton variant="white" orangeShadow href="/contact">
            <span>Let’s Connect</span>
            <ArrowUpRight size={20} strokeWidth={2.75} aria-hidden="true" />
          </BrutalistButton>
        </div>
      </div>

      <div className="thanks-photo">
        <div className="thanks-photo-stage">
          <div className="arch" data-thanks-arch="" />
          <div className="thanks-img-wrap" data-thanks-photo="">
            <Image
              src={THANKS_DATA.image}
              alt={THANKS_DATA.imageAlt}
              width={760}
              height={920}
              sizes="(max-width: 640px) 92vw, 40vw"
              className="thanks-img"
            />
          </div>
          <DotMatrix className="thanks-dots" />
        </div>
      </div>
    </section>
  );
}
