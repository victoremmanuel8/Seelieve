'use client';

import styled, { css } from 'styled-components';

export const Button = styled.a<{ $outline?: boolean }>`
  display: inline-flex; justify-content: center; align-items: center; min-height: 48px; padding: 0 24px;
  border: 2px solid transparent; border-radius: 32px; font: 600 1rem ${({ theme }) => theme.fonts.body};
  text-decoration: none; white-space: nowrap; cursor: pointer;
  background: ${({ theme }) => theme.colors.cyan}; color: ${({ theme }) => theme.colors.navy};
  transition: transform .2s, box-shadow .2s;
  &:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(34, 211, 255, .3); }
  ${({ $outline }) => $outline && css` background: transparent; border-color: currentColor; color: inherit; `}
`;
