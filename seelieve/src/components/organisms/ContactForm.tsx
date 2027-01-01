'use client';

import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import styled from 'styled-components';
import { Button } from '@/components/atoms/Button';
import { Columns, Section, Stack } from '@/components/atoms/Section';
import { Field } from '@/components/molecules/Field';
import { InstagramLink, WhatsLink } from '@/components/molecules/SocialLinks';
import { serviceOptions } from '@/lib/content';
import { leadMessage, leadSchema, type Lead } from '@/lib/lead';
import { site, whatsappUrl } from '@/lib/site';

const Form = styled.form`background: #fff; border-radius: 24px; padding: 28px; display: grid; gap: 16px;`;
const Notice = styled.small`color: ${({ theme }) => theme.colors.muted};`;

const send = (lead: Lead) => {
  const url = whatsappUrl(leadMessage(lead));
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.assign(url); // pop-up bloqueado: abre na mesma aba
};

export function ContactForm({ score }: { score: number | null }) {
  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    mode: 'onTouched',
    defaultValues: { name: '', company: '', phone: '', service: '' as Lead['service'], message: '' },
  });

  const required = useWatch({ control, name: ['name', 'company', 'phone', 'service'] });
  const filled = required.every((value) => value?.trim());

  useEffect(() => {
    if (score === null) return;
    setValue('service', 'Quero uma avaliação geral');
    setValue('message', `Fiz o teste de presença digital e marquei ${score} de 5 itens.`);
  }, [score, setValue]);

  return (
    <Section id="contato" tone="mist">
      <Columns>
        <Stack>
          <h2>Vamos melhorar sua visibilidade?</h2>
          <p>Conte o que você precisa e fale com a gente pelo WhatsApp.</p>
          <WhatsLink label />
          <InstagramLink label />
        </Stack>

        <Stack style={{ justifyItems: 'stretch' }}>
          <Form noValidate onSubmit={handleSubmit(send)}>
            <Field label="Seu nome" error={errors.name?.message}>
              <input autoComplete="name" {...register('name')} />
            </Field>
            <Field label="Empresa" error={errors.company?.message}>
              <input autoComplete="organization" {...register('company')} />
            </Field>
            <Field label="Seu WhatsApp" error={errors.phone?.message}>
              <input type="tel" autoComplete="tel" placeholder="(13) 90000-0000" {...register('phone')} />
            </Field>
            <Field label="O que você procura?" error={errors.service?.message}>
              <select {...register('service')}>
                <option value="" disabled>Selecione uma opção</option>
                {serviceOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field label="Mensagem (opcional)" error={errors.message?.message}>
              <textarea rows={3} maxLength={600} {...register('message')} />
            </Field>

            {filled && (
              <>
                <Button as="button" type="submit">Enviar pelo WhatsApp</Button>
                <Notice>Ao enviar, você autoriza a Seelieve a usar estes dados para entrar em contato.</Notice>
              </>
            )}
          </Form>
        </Stack>
      </Columns>
    </Section>
  );
}