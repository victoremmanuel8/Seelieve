# Seelieve — landing page

Requer Node 20.9 ou superior.

```bash
npm install
cp .env.example .env.local   # informe o domínio real
npm run dev                  # http://localhost:3000
npm run typecheck && npm run build
```

## Estrutura (atomic design)
- `atoms`: botão, seção, logo, animação de entrada
- `molecules`: card de busca, campo de formulário, links sociais
- `organisms`: header, hero, serviços, diagnóstico, chat, dúvidas, contato, rodapé
- `templates`: monta a página e liga o diagnóstico ao formulário

Textos em `src/lib/content.ts`; WhatsApp, Instagram e domínio em `src/lib/site.ts`.
