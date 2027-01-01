'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import styled, { keyframes } from 'styled-components';
import { searches } from '@/lib/content';

const blink = keyframes`50% { opacity: 0; }`;
const Card = styled(motion.div)`background: #fff; color: ${({ theme }) => theme.colors.ink}; border-radius: 28px; padding: 24px; display: grid; gap: 14px; box-shadow: 0 30px 70px rgba(0,0,0,.35);`;
const Bar = styled.div`border: 2px solid ${({ theme }) => theme.colors.mist}; border-radius: 30px; padding: 12px 18px; min-height: 52px;`;
const Caret = styled.span`display: inline-block; width: 2px; height: 1.15em; margin-left: 2px; vertical-align: text-bottom; background: ${({ theme }) => theme.colors.blue}; animation: ${blink} 1s steps(1) infinite;`;
const Hit = styled.div`border: 3px solid ${({ theme }) => theme.colors.cyan}; border-radius: 16px; padding: 14px 18px; b { color: ${({ theme }) => theme.colors.blue}; font: 700 1.15rem ${({ theme }) => theme.fonts.head}; }`;

function useTypewriter() {
  const [state, setState] = useState({ word: 0, length: 0, erasing: false });
  const full = `${searches[state.word].term} perto de mim`;

  useEffect(() => {
    const done = !state.erasing && state.length === full.length;
    const empty = state.erasing && state.length === 0;
    const id = setTimeout(() => {
      setState((s) => {
        if (done) return { ...s, erasing: true };
        if (empty) return { word: (s.word + 1) % searches.length, length: 0, erasing: false };
        return { ...s, length: s.length + (s.erasing ? -1 : 1) };
      });
    }, done ? 1800 : state.erasing ? 40 : 90);
    return () => clearTimeout(id);
  }, [state, full]);

  return { text: full.slice(0, state.length), result: searches[state.word].result };
}

export function SearchCard() {
  const { text, result } = useTypewriter();
  return (
    <Card animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
      <Bar aria-label="dentistas, hotéis, mecânicas e outros negócios perto de mim">
        <span aria-hidden="true">{text}<Caret /></span>
      </Bar>
      <Hit><b>{result}</b><div>Site, telefone, endereço e avaliações à vista</div></Hit>
      <small>Ilustração. A posição real depende de concorrência, região e trabalho contínuo.</small>
    </Card>
  );
}
