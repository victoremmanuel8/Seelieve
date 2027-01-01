'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import styled from 'styled-components';
import { Section } from '@/components/atoms/Section';
import { services } from '@/lib/content';

const Tabs = styled.div`display: flex; flex-wrap: wrap; gap: 10px;`;
const Tab = styled.button`
  min-height: 46px; padding: 0 20px; border: 2px solid ${({ theme }) => theme.colors.navy}; border-radius: 30px; background: transparent; color: ${({ theme }) => theme.colors.navy}; font: 600 1rem ${({ theme }) => theme.fonts.body}; cursor: pointer;
  &[aria-selected='true'] { background: ${({ theme }) => theme.colors.navy}; color: #fff; }
`;
const Panel = styled(motion.div)`background: ${({ theme }) => theme.colors.mist}; border-radius: 24px; padding: 32px; display: grid; gap: 16px; ul { margin: 0; padding-left: 20px; }`;

export function Services() {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const service = services[current];

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (current + step + services.length) % services.length;
    setCurrent(next);
    refs.current[next]?.focus();
  };

  return (
    <Section id="servicos">
      <h2>Com o que trabalhamos</h2>
      <Tabs role="tablist" aria-label="Serviços" onKeyDown={onKey}>
        {services.map((s, i) => (
          <Tab key={s.tab} ref={(el) => { refs.current[i] = el; }} id={`tab-${i}`} role="tab" aria-controls="painel" aria-selected={i === current} tabIndex={i === current ? 0 : -1} onClick={() => setCurrent(i)}>
            {s.tab}
          </Tab>
        ))}
      </Tabs>
      <Panel key={current} id="painel" role="tabpanel" aria-labelledby={`tab-${current}`} initial={{ opacity: 0.4, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h3>{service.title}</h3>
        <p>{service.text}</p>
        <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </Panel>
    </Section>
  );
}
