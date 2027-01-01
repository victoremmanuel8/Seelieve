'use client';

import styled from 'styled-components';
import { ChatIcon, InstagramIcon } from '@/components/atoms/Icons';
import { site } from '@/lib/site';

const Link = styled.a`
  display: inline-flex; align-items: center; gap: 8px; min-width: 44px; min-height: 44px; justify-content: center;
  color: inherit; text-decoration: none; font-weight: 600;
  &:hover { text-decoration: underline; }
`;

export function InstagramLink({ label }: { label?: boolean }) {
  return (
    <Link href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Seelieve">
      <InstagramIcon />
      {label && '@seelieve.digital'}
    </Link>
  );
}

export function WhatsLink({ label }: { label?: boolean }) {
  return (
    <Link href={site.whatsApp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Seelieve">
      <ChatIcon />
      {label && 'WhatsApp Seelive'}
    </Link>
  );
}
