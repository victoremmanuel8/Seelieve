'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import styled from 'styled-components';
import { Button } from '@/components/atoms/Button';
import { Columns, Section, Stack } from '@/components/atoms/Section';
import { chatExamples } from '@/lib/content';

const Options = styled.div`display: flex; flex-wrap: wrap; gap: 12px;`;
const Chat = styled.div`background: #fff; color: ${({ theme }) => theme.colors.ink}; border-radius: 28px; padding: 24px; display: flex; flex-direction: column; gap: 12px; min-height: 340px;`;
const Message = styled(motion.div)<{ $mine?: boolean }>`
  max-width: 85%; padding: 12px 18px; border-radius: 20px;
  align-self: ${({ $mine }) => ($mine ? 'flex-end' : 'flex-start')};
  background: ${({ $mine, theme }) => ($mine ? theme.colors.navy : theme.colors.mist)};
  color: ${({ $mine, theme }) => ($mine ? '#fff' : theme.colors.ink)};
`;

export function ChatDemo() {
  const [selected, setSelected] = useState<number | null>(null);
  const example = selected === null ? null : chatExamples[selected];

  return (
    <Section tone="dark">
      <Columns>
        <Stack>
          <h2>Cliente e empresa mais próximos</h2>
          <p>Uma automação pode responder na hora, coletar os dados e avisar sua equipe. Escolha uma pergunta e veja um exemplo.</p>
          <Options>
            {chatExamples.map((c, i) => (
              <Button key={c.label} as="button" type="button" $outline onClick={() => setSelected(i)}>{c.label}</Button>
            ))}
          </Options>
        </Stack>
        <Chat aria-live="polite">
          {!example && <Message>Olá! Como posso ajudar? (demonstração)</Message>}
          {example && (
            <>
              <Message key={`q${selected}`} $mine initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{example.question}</Message>
              <Message key={`a${selected}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>{example.answer}</Message>
            </>
          )}
        </Chat>
      </Columns>
    </Section>
  );
}
