# Portfólio · Flávio Henrique

Portfólio com os sites que desenvolvi para clientes reais, desafios de empresas e projetos do SENAI.
Feito com HTML, CSS e JavaScript puros, com animação 3D em Three.js. Não precisa de build.

- Firebase: https://portifolio-flavio-3273e-5ddc3.web.app
- Vercel: https://portifolio-flavio-orpin.vercel.app

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos, projetos, contatos e visual | `site/index.html` |
| Animação 3D e efeitos de scroll | `site/cena.js` |
| Imagens, fontes e vídeo | `site/` |

## Rodar localmente

```bash
npm run dev
```

## Publicar

- **Vercel:** publica sozinha a cada push na `master`.
- **Firebase:** precisa do comando abaixo.

```bash
npm install -g firebase-tools
firebase login
npm run deploy
```
