'use client';

import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; color: ${({ theme }) => theme.colors.ink}; background: #fff; font: 16px/1.6 ${({ theme }) => theme.fonts.body}; }
  h1, h2, h3 { font-family: ${({ theme }) => theme.fonts.head}; line-height: 1.1; margin: 0; text-wrap: balance; }
  h2 { font-size: clamp(1.7rem, 4vw, 2.5rem); }
  p { margin: 0; max-width: 60ch; }
  section[id] { scroll-margin-top: 80px; }
  :focus-visible { outline: 3px solid ${({ theme }) => theme.colors.cyan}; outline-offset: 3px; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
`;
