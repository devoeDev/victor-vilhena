# Site Institucional — Dr. Victor Vilhena

Projeto desenvolvido em **React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide React**.

## Como rodar localmente

```bash
npm install
npm run dev
```

## Como gerar o build de produção

```bash
npm run build
```

Os arquivos compilados ficarão na pasta `dist/` (prontos para subir na Vercel, Hostinger VPS/Nginx ou Plesk).

## Onde editar dados do médico e configurar o formulário

Edite `src/config/siteConfig.ts`:
- `crm`, `rqe`, `whatsapp`, `contact` (e-mail, Lattes, Instagram, livro)
- `contactForm.endpoint`: opcional — cole uma URL do Formspree ou API PHP/Laravel própria para envio automático por e-mail. Enquanto estiver vazio, o formulário funciona imediatamente com envio formatado em 1 clique via WhatsApp ou E-mail.

## Onde adicionar fotos na Galeria

1. Salve as imagens em `public/images/`
2. Registre os novos itens no array `GALLERY_ITEMS` em `src/data/gallery.ts`
