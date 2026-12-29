# Portfólio · Flávio Henrique

Portfólio com os sites que desenvolvi para clientes reais, desafios de empresas e projetos do SENAI.
Feito com HTML, CSS e JavaScript puros, com animação 3D em Three.js. Não precisa de build.

- Firebase: https://portifolio-flavio-3273e-5ddc3.web.app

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

O GitHub publica sozinho no Firebase a cada merge na `master` (`.github/workflows/firebase-hosting.yml`).
Precisa do secret `FIREBASE_SERVICE_ACCOUNT_PORTIFOLIO_FLAVIO_3273E` no repositório.

Para publicar à mão, ou para atualizar também as regras do Firestore:

```bash
npm install -g firebase-tools
firebase login
npm run deploy
```
