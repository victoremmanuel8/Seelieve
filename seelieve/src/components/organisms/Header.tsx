'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import styled from 'styled-components';
import { Button } from '@/components/atoms/Button';
import { Logo } from '@/components/atoms/Logo';
import { InstagramLink, WhatsLink } from '@/components/molecules/SocialLinks';
import { navLinks } from '@/lib/content';
import { whatsappUrl } from '@/lib/site';

const Bar = styled.header`position: sticky; top: 0; z-index: 20; padding: 10px 16px; background: rgba(2,8,70,.92); backdrop-filter: blur(12px); color: #fff;`;
const Row = styled.div`max-width: 1040px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 12px;`;
const Brand = styled.a`display: flex; align-items: center; gap: 10px; color: inherit; text-decoration: none; font: 700 1.5rem ${({ theme }) => theme.fonts.head}; @media (max-width: 420px) { font-size: 1.1rem; }`;
const Nav = styled.nav`
  display: flex; gap: 24px;
  a { color: ${({ theme }) => theme.colors.soft}; text-decoration: none; font-weight: 500; }
  a:hover, a[aria-current] { color: ${({ theme }) => theme.colors.cyan}; }
  @media (max-width: 760px) { display: none; }
`;
const Actions = styled.div`display: flex; align-items: center; gap: 8px; a:last-child { @media (max-width: 420px) { padding: 0 12px; font-size: .85rem; } }`;
const Progress = styled(motion.div)`position: absolute; left: 0; bottom: 0; width: 100%; height: 3px; transform-origin: left; background: ${({ theme }) => theme.colors.cyan};`;

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const { scrollYProgress } = useScroll();
  const active = useActiveSection();
  return (
    <Bar>
      <Row>
        <Brand href="#inicio"><Logo />Seelieve</Brand>
        <Nav aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>{l.label}</a>
          ))}
        </Nav>
        <Actions>
          <InstagramLink />
          <WhatsLink />
        </Actions>
      </Row>
      <Progress style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </Bar>
  );
}
