'use client';

import styled, { css } from 'styled-components';
import type { ReactNode } from 'react';

type Tone = 'light' | 'mist' | 'dark';

const Band = styled.section<{ $tone: Tone }>`
  padding: 72px 16px;
  ${({ $tone, theme }) => $tone === 'mist' && css` background: ${theme.colors.mist}; `}
  ${({ $tone, theme }) => $tone === 'dark' && css` background: ${theme.colors.navy}; color: #fff; p { color: ${theme.colors.soft}; } `}
`;
export const Container = styled.div`max-width: 1040px; margin: 0 auto; display: grid; gap: 32px;`;
export const Columns = styled.div`
  display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 40px; align-items: center;
  > * { min-width: 0; }
`;
export const Stack = styled.div`display: grid; gap: 20px; justify-items: start;`;

export function Section({ id, tone = 'light', children }: { id?: string; tone?: Tone; children: ReactNode }) {
  return (
    <Band id={id} $tone={tone}>
      <Container>{children}</Container>
    </Band>
  );
}
