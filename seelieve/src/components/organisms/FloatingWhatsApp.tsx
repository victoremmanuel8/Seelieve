'use client';

import { motion } from 'motion/react';
import styled from 'styled-components';
import { ChatIcon } from '@/components/atoms/Icons';
import { whatsappUrl } from '@/lib/site';

const Float = styled(motion.a)`position: fixed; right: 16px; bottom: 16px; z-index: 25; width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; background: ${({ theme }) => theme.colors.whatsapp}; color: #052e16; box-shadow: 0 10px 24px rgba(0,0,0,.25);`;

export function FloatingWhatsApp() {
  return (
    <Float href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Pedir orçamento pelo WhatsApp" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
      <ChatIcon />
    </Float>
  );
}
