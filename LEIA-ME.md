# Portfólio

- `index.html`: textos e estrutura
- `style.css`: cores (no começo, em `:root`), tamanhos e layout
- `script.js`: frases animadas (lista `palavras`), filtros, janelas e acessibilidade
- `fonts/`: fontes usadas pelo site

## Editar
Abra a pasta no VS Code e dê dois cliques em `index.html` para ver no navegador.

## Colocar sua foto
1. Salve a foto na pasta como `foto.jpg`.
2. No `index.html`, procure `<div>SS</div>` dentro de `class="foto"` e troque por:
   `<img src="foto.jpg" alt="Foto de Sthefany Saturnino">`

## Publicar no GitHub Pages
1. Crie um repositório novo e público, por exemplo `portfolio`.
   Não use o `Meu-Portfolio`: o site tem um link para ele.
2. Envie o conteúdo desta pasta (o `index.html` precisa ficar na raiz).
3. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
4. O site fica em https://sthefanysaturnino.github.io/portfolio/
