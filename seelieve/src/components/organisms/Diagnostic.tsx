'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import styled from 'styled-components';
import { Button } from '@/components/atoms/Button';
import { Columns, Section, Stack } from '@/components/atoms/Section';
import { Reveal } from '@/components/atoms/Reveal';
import { checklist } from '@/lib/content';

const Check = styled.label`display: flex; gap: 12px; background: #fff; border-radius: 14px; padding: 14px 16px; cursor: pointer; input { width: 22px; height: 22px; flex: none; accent-color: ${({ theme }) => theme.colors.blue}; }`;
const Track = styled.div`width: 100%; height: 14px; border-radius: 7px; background: #d5dcf3; overflow: hidden;`;
const Fill = styled(motion.div)`height: 100%; transform-origin: left; background: ${({ theme }) => theme.colors.blue};`;

export function Diagnostic({ onDiscuss }: { onDiscuss: (score: number) => void }) {
  const [checked, setChecked] = useState<boolean[]>(() => checklist.map(() => false));
  const score = checked.filter(Boolean).length;
  const missing = checklist.find((_, i) => !checked[i]);
  const advice = !score ? 'Marque os itens para ver por onde começar.' : missing ? `Um bom próximo passo: ${missing.service}.` : 'Ótima base. Agora vale medir os resultados e otimizar.';

  return (
    <Section id="teste" tone="mist">
      <Stack><h2>Como está sua presença digital?</h2><p>Marque o que sua empresa já tem.</p></Stack>
      <Columns>
        <Stack style={{ justifyItems: 'stretch' }}>
          {checklist.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <Check>
                <input type="checkbox" checked={checked[i]} onChange={() => setChecked((c) => c.map((v, j) => (i === j ? !v : v)))} />
                {item.label}
              </Check>
            </Reveal>
          ))}
        </Stack>
        <Stack style={{ justifyItems: 'stretch' }} aria-live="polite">
          <h3>{score} de {checklist.length} itens</h3>
          <Track><Fill initial={false} animate={{ scaleX: score / checklist.length }} /></Track>
          <p>{advice}</p>
          <Button href="#contato" onClick={() => onDiscuss(score)}>Conversar sobre o resultado</Button>
        </Stack>
      </Columns>
    </Section>
  );
}
