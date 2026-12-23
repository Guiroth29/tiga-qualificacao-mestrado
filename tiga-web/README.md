# TIGA: máscara de aplicação da taxonomia

Interface pública da TIGA (Taxonomia de Integração da IA Generativa no Audiovisual
Não Interativo). A pessoa responde perguntas em linguagem de produção, sem jargão
acadêmico nem de computação, e recebe uma ficha com o perfil do uso de IA, o
veredito por tópico e o que fazer sobre cada ponto.

Base empírica: mapeamento sistemático com 60 estudos primários da IEEE Xplore e da
ACM Digital Library. A busca cobriu de 1º de janeiro de 2022 a 26 de abril de 2025;
nenhum estudo de 2022 passou nos critérios.

## Rodar

Não há dependências nem etapa de build para desenvolver:

```bash
python3 -m http.server 8000
# depois: http://localhost:8000
```

## Antes de publicar

```bash
python3 build.py
```

O GitHub Pages publica esta pasta como está, sem rodar o build. Por isso rode o
comando e inclua no commit o `index.html` e o `dist/tiga.html` que ele atualiza:

| arquivo | o que muda |
| --- | --- |
| `index.html` | recebe `?v=hash` nos links de CSS e JS, para o navegador não misturar versões guardadas em cache |
| `dist/tiga.html` | página completa em um arquivo só: abre com duplo clique, cabe num pendrive ou anexo de e-mail |
| `dist/tiga-artifact.html` | o mesmo conteúdo sem as tags de documento, para publicar como Artifact (fora do git) |

Os fontes em `assets/` são a fonte da verdade. Edite lá, nunca em `dist/`.

## Estrutura

```
index.html            marcação e landmarks
assets/css/styles.css tokens, os dois temas, componentes, animações e impressão
assets/js/content.js  textos em pt-BR e inglês, facetas, vereditos, regras,
                      estudos de exemplo, glossário e a página sobre a construção
assets/js/tables.js   gera os arquivos CSV e Excel, sem biblioteca
assets/js/app.js      formulário, cálculo dos índices, telas e navegação
build.py              carimba as versões e gera os arquivos únicos
```

Para mudar um texto, uma faceta ou uma regra de recomendação, mexa em
`content.js`: cada texto é um par `{ pt, en }`. Os números da aba "Como a TIGA foi
construída?" ficam em `BUILT` e vêm da dissertação.

## Como o resultado é calculado

Três índices de 0 a 100, todos derivados das respostas:

- **Autonomia**: o quanto da decisão criativa foi delegado à ferramenta.
- **Exigência técnica**: média simples de família arquitetural, saída,
  infraestrutura e gargalo.
- **Custo sociotécnico**: média simples de autoria, viés, impacto no trabalho,
  reprodutibilidade e perceptibilidade.

Resposta sem pontuação (por exemplo, "não sei dizer") fica fora da média.

Duas decisões de projeto que valem registro:

1. *Não reportado* nunca vale como risco baixo: ausência de menção não é ausência
   de risco. Foi um dos refinamentos que a aplicação a estudos reais exigiu.
2. Quando a autonomia é alta e o custo declarado é baixo, a ficha emite um alerta
   de subdeclaração, em vez de aceitar o número.

O resultado não avalia qualidade artística nem técnica, e a tela de resultado diz
isso.

## O que fica salvo no navegador

- `localStorage`: idioma, tema, modo técnico e as fichas que a pessoa guardou.
  Só o objeto `sheets`, em `app.js`, lê, grava e apaga essas fichas: para levar
  o histórico a um servidor, troque as três funções dele.
- `sessionStorage`: a classificação em andamento, só na aba atual. Uma nova
  classificação começa sempre em branco.

Nada é enviado a servidor.

## Acessibilidade

- Landmarks, link de salto e `fieldset`/`legend` por pergunta.
- Cartões de opção são `<label>` sobre `input` real: teclado nativo.
- O foco acompanha a troca de tela e vai até a primeira pergunta sem resposta.
- O glossário é um painel ao lado, que não prende o foco e fecha com Esc. No
  celular ele cobre a tela, e a página de trás fica inerte.
- Os termos sublinhados abrem o glossário naquele termo, também pelo teclado. A
  lista de palavras fica no campo `match` de `GLOSSARY`, em `content.js`.
- O fundo animado e as entradas de tela param com `prefers-reduced-motion`.
- Contraste AA nos dois temas; estado nunca depende só de cor.
- Alvos de toque de 44px em ponteiro grosso.
- `prefers-reduced-motion` e `prefers-color-scheme` respeitados.
