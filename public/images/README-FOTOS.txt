GUIA DE IMAGENS — SITE DR. VICTOR VILHENA (v3)
===============================================

Para trocar qualquer foto sem quebrar o layout, substitua os arquivos mantendo o mesmo nome:

1. dr-victor-hero.jpg (Hero — foto principal)
   - Quando receber a foto original inteira (sem o corte circular do WhatsApp),
     salve aqui em proporção 4:5 (ex: 1000x1250px) e, em src/config/siteConfig.ts,
     altere `heroFrameStyle: 'circle'` para `heroFrameStyle: 'arch'`.
   - Em src/data/gallery.ts, remova `isCircular: true` do item correspondente.

2. dr-victor-livro.jpg (Seção Livro & Docência)
   - Ideal: foto posada/editorial em alta resolução ou mockup limpo da capa da 2ª edição (Editora Manole),
     em proporção horizontal 4:3 (ex: 1200x900px).

3. instituto-anandamida-evento.jpg (Card lateral e Galeria)
   - Ideal: foto crua do lançamento na Livraria Leitura ou palestra (sem arte de Instagram por cima),
     proporção 4:3.

4. Logos monocromáticos opcionais na Trust Bar (Hero):
   - Salve em public/images/logos/ (ex: ufs.svg, sirio.svg, amb.svg, manole.svg, anandamida.svg)
     e informe `logoSrc` no array `institutions` em src/config/siteConfig.ts.
