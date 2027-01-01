import { z } from 'zod';
import { serviceOptions } from './content';

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Informe seu nome'),
  company: z.string().trim().min(2, 'Informe a empresa'),
  phone: z.string().refine((v) => /^(55)?\d{10,11}$/.test(v.replace(/\D/g, '')), 'Informe o número com DDD'),
  service: z.enum(serviceOptions, { error: 'Escolha uma opção' }),
  message: z.string().max(600, 'Use até 600 caracteres'),
});

export type Lead = z.infer<typeof leadSchema>;

export const leadMessage = (l: Lead) =>
  ['Olá, Seelieve!', `Nome: ${l.name}`, `Empresa: ${l.company}`, `WhatsApp: ${l.phone}`, `Interesse: ${l.service}`, l.message && `Mensagem: ${l.message}`]
    .filter(Boolean)
    .join('\n');