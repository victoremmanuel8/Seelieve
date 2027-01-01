'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

/** Só desloca (sem esconder), para o conteúdo continuar visível sem JavaScript. */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ y: 28 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  );
}
