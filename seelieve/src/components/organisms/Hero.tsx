'use client';

import type { PointerEvent } from 'react';
import styled from 'styled-components';
import { Button } from '@/components/atoms/Button';
import { Columns, Container, Stack } from '@/components/atoms/Section';
import { SearchCard } from '@/components/molecules/SearchCard';

const Wrap = styled.div`padding: 72px 16px; color: #fff; background: radial-gradient(600px circle at var(--x, 75%) var(--y, 25%), #123a9e 0, ${({ theme }) => theme.colors.navy} 70%);`;
const Title = styled.h1`font-size: clamp(2.1rem, 5vw, 3.4rem); span { color: ${({ theme }) => theme.colors.cyan}; }`;
const Lead = styled.p`color: ${({ theme }) => theme.colors.soft};`;
const Actions = styled.div`display: flex; flex-wrap: wrap; gap: 12px;`;

const follow = (e: PointerEvent<HTMLDivElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
};

export function Hero() {
  return (
    <Wrap onPointerMove={follow}>
      <Container>
        <Columns>
          <Stack>
            <Title>Criação de sites e SEO para sua empresa ser <span>encontrada no Google</span></Title>
            <Lead>Criamos sites, trabalhamos sua visibilidade no Google e automatizamos o atendimento para aproximar o cliente do seu negócio.</Lead>
            <Actions>
              <Button href="#contato">Quero mais clientes</Button>
              <Button href="#teste" $outline>Testar minha presença</Button>
            </Actions>
          </Stack>
          <SearchCard />
        </Columns>
      </Container>
    </Wrap>
  );
}
