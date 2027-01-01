'use client';

import { useState } from 'react';
import { ChatDemo } from '@/components/organisms/ChatDemo';
import { ContactForm } from '@/components/organisms/ContactForm';
import { Diagnostic } from '@/components/organisms/Diagnostic';
import { Faq } from '@/components/organisms/Faq';
import { FloatingWhatsApp } from '@/components/organisms/FloatingWhatsApp';
import { Footer } from '@/components/organisms/Footer';
import { Header } from '@/components/organisms/Header';
import { Hero } from '@/components/organisms/Hero';
import { Services } from '@/components/organisms/Services';

export function LandingTemplate() {
  const [score, setScore] = useState<number | null>(null);
  return (
    <>
      <Header />
      <main id="inicio">
        <Hero />
        <Services />
        <Diagnostic onDiscuss={setScore} />
        <ChatDemo />
        <Faq />
        <ContactForm score={score} />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}
