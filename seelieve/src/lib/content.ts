export const navLinks = [
  { id: 'servicos', label: 'Serviços' },
  { id: 'teste', label: 'Diagnóstico' },
  { id: 'duvidas', label: 'Dúvidas' },
  { id: 'contato', label: 'Contato' },
] as const;

export const searches = [
  { term: 'dentistas', result: 'Seu consultório aqui' },
  { term: 'hotéis', result: 'Seu hotel aqui' },
  { term: 'mecânicas', result: 'Sua oficina aqui' },
  { term: 'restaurantes', result: 'Seu restaurante aqui' },
  { term: 'salões de beleza', result: 'Seu salão aqui' },
  { term: 'pousadas', result: 'Sua pousada aqui' },
] as const;

export const serviceOptions = ['Criação de site', 'SEO no Google', 'Automações', 'Quero uma avaliação geral'] as const;

export const services = [
  { tab: 'Sites', title: 'Um site que transforma visita em contato', text: 'Sua empresa disponível 24 horas, com informações claras e um caminho curto até o atendimento.', items: ['Adaptado ao celular', 'Botões de WhatsApp e formulário de contato', 'Estrutura preparada para o Google'] },
  { tab: 'SEO no Google', title: 'Seja encontrado por quem já está procurando', text: 'Organizamos seu site e sua presença no Google para melhorar a visibilidade nas buscas da sua região.', items: ['Perfil da Empresa no Google', 'Palavras que seus clientes pesquisam', 'Ajustes técnicos e de conteúdo'] },
  { tab: 'Automações', title: 'Menos tarefa repetida, resposta mais rápida', text: 'Automatizamos etapas do atendimento para o cliente não ficar esperando.', items: ['Respostas para perguntas frequentes', 'Coleta de dados e agendamento', 'Avisos para sua equipe'] },
] as const;

export const checklist = [
  { label: 'Apareço no Google Maps com dados atualizados', service: 'SEO no Google' },
  { label: 'Tenho um site que funciona bem no celular', service: 'Criação de site' },
  { label: 'Sou encontrado quando buscam pelo meu serviço', service: 'SEO no Google' },
  { label: 'Respondo clientes mesmo fora do horário', service: 'Automações' },
  { label: 'Agendamentos ou pedidos são organizados sozinhos', service: 'Automações' },
] as const;

export const chatExamples = [
  { label: 'Agendar horário', question: 'Tem horário amanhã?', answer: 'Temos sim. Prefere manhã ou tarde?' },
  { label: 'Pedir orçamento', question: 'Quanto custa o serviço?', answer: 'Vou preparar seu orçamento. Qual serviço você precisa?' },
  { label: 'Saber o endereço', question: 'Onde vocês ficam?', answer: 'Envio o endereço e o link do mapa agora mesmo.' },
] as const;

export const faqs = [
  { q: 'O que é SEO?', a: 'É o conjunto de ajustes no site e no conteúdo para sua empresa aparecer melhor nas buscas do Google.' },
  { q: 'Vocês garantem a primeira posição no Google?', a: 'Não. A posição depende da concorrência, da região e de trabalho contínuo, e o Google não vende posição na busca orgânica.' },
  { q: 'Preciso ter um site para receber clientes pela internet?', a: 'Um Perfil da Empresa no Google já ajuda. O site acrescenta informações sobre seus serviços e um caminho próprio para o contato.' },
  { q: 'O que dá para automatizar?', a: 'Respostas a perguntas frequentes, coleta de dados, agendamentos e avisos para a sua equipe.' },
] as const;
