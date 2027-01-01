'use client';

import styled from 'styled-components';
import { InstagramLink, WhatsLink } from '@/components/molecules/SocialLinks';
import { site } from '@/lib/site';

const Card = styled.div`
  position: relative;
  overflow: hidden;
  margin: -20px; 
  padding: 64px 176px 36px;
  background: ${({ theme }) => theme.colors.navy};
  color: ${({ theme }) => theme.colors.soft};

  @media (max-width: 768px) {
    padding: 40px 24px 28px;
    border-radius: 24px;
  }
`;

const Glow = styled.div`
  position: absolute;
  right: -80px;
  top: -60px;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%);
  pointer-events: none;
`;

const MainGrid = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 48px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const BrandCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 380px;
`;

const BrandName = styled.strong`
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
`;

const Tagline = styled.p`
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    color: #ffffff;
    text-decoration: none;
    font-size: 0.875rem;
    transition: background 0.2s ease, border-color 0.2s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.5);
    }
  }
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  justify-self: end;
  padding-right: 40px;

  @media (max-width: 768px) {
    justify-self: start;
    padding-right: 0;
  }
`;

const NavItem = styled.a<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 1.5rem;
  font-weight: 500;
  color: ${({ $active }) => ($active ? '#ffffff' : 'rgba(255, 255, 255, 0.82)')};
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #818cf8;
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    transition: opacity 0.2s ease;
  }

  &:hover {
    color: #ffffff;
    transform: translateX(4px);

    &::before {
      opacity: 1;
    }
  }

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const Divider = styled.hr`
  position: relative;
  z-index: 1;
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  margin: 48px 0 24px;
`;

const BottomBar = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 0.825rem;
  color: rgba(255, 255, 255, 0.65);
`;

const LegalLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  a {
    color: rgba(255, 255, 255, 0.72);
    text-decoration: underline;
    text-underline-offset: 3px;
    transition: color 0.2s ease;

    &:hover {
      color: #ffffff;
    }
  }
`;

const Dot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #818cf8;
`;

export function Footer() {
  const year = new Date().getFullYear();

  return (
      <Card>
        <Glow />

        <MainGrid>
          <BrandCol>
            <BrandName>{site.name}</BrandName>
            <Tagline>
              Criamos sites rápidos, SEO estratégico e automações inteligentes para
              gerar mais clientes para o seu negócio.
            </Tagline>
            <SocialRow>
              <InstagramLink label />
              <WhatsLink label />
            </SocialRow>
          </BrandCol>

          <NavList aria-label="Navegação do rodapé">
            <NavItem href="#inicio" $active>Início</NavItem>
            <NavItem href="#contato">Contato</NavItem>
          </NavList>
        </MainGrid>

        <Divider />

        <BottomBar>
          <span>© {year} {site.name}. Todos os direitos reservados.</span>
          <LegalLinks>
            <a href="/privacidade">Política de Privacidade</a>
            <Dot aria-hidden="true" />
            <a href="/termos">Termos de Uso</a>
          </LegalLinks>
        </BottomBar>
      </Card>
  );
}
