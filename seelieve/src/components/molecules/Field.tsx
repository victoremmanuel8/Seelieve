'use client';

import styled from 'styled-components';
import type { ReactNode } from 'react';

const Label = styled.label`
  display: grid; gap: 6px; font-weight: 600;
  input, select, textarea { width: 100%; font: 400 1rem ${({ theme }) => theme.fonts.body}; padding: 12px 14px; border: 2px solid ${({ theme }) => theme.colors.line}; border-radius: 12px; background: #fff; color: ${({ theme }) => theme.colors.ink}; }
  [aria-invalid='true'] { border-color: ${({ theme }) => theme.colors.error}; }
`;
export const ErrorText = styled.span`color: ${({ theme }) => theme.colors.error}; font-size: .85rem; font-weight: 400;`;

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <Label>
      {label}
      {children}
      {error && <ErrorText role="alert">{error}</ErrorText>}
    </Label>
  );
}
