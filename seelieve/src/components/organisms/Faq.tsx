'use client';

import styled from 'styled-components';
import { Section } from '@/components/atoms/Section';
import { Reveal } from '@/components/atoms/Reveal';
import { faqs } from '@/lib/content';

const Item = styled.details`border: 2px solid ${({ theme }) => theme.colors.mist}; border-radius: 16px; padding: 16px 20px; summary { cursor: pointer; font-weight: 600; } p { margin-top: 10px; color: ${({ theme }) => theme.colors.muted}; }`;

export function Faq() {
  return (
    <Section id="duvidas">
      <h2>Dúvidas frequentes</h2>
      <div style={{ display: 'grid', gap: 12 }}>
        {faqs.map((f) => (
          <Reveal key={f.q}><Item><summary>{f.q}</summary><p>{f.a}</p></Item></Reveal>
        ))}
      </div>
    </Section>
  );
}
