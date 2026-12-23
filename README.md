# TIGA: pesquisa de mestrado e ferramenta web

Pesquisa de mestrado em Informática (PPGInf / UFPR) de **Guilherme de Queiroz Lima Roth**.

A TIGA (*Taxonomy for Integrating Generative AI in Non-Interactive Audiovisual Production*) é uma taxonomia multidimensional para classificar o uso de inteligência artificial generativa em filme, série, clipe, publicidade e animação linear.

Orientação: Natasha Malveira Costa Valentim. Coorientação: Rafael de Andrade Pereira.

**Artigo publicado** (mapeamento sistemático, WebMedia 2026):
[10.5753/webmedia.2026.29899](https://doi.org/10.5753/webmedia.2026.29899)

## Como ver o site

Não é preciso instalar nada. Abra o link:

**https://guiroth29.github.io/tiga-qualificacao-mestrado/**

A página funciona em celular e computador, em português e inglês, nos modos claro
e escuro. Todo push na `main` republica o site.

- **Classificar meu projeto** percorre o protocolo da taxonomia e gera a ficha,
  para um projeto próprio ou para um artigo.
- **Abrir esta ficha** mostra um exemplo pronto (estudo MagicVFX do corpus).
- A ficha começa pelo que fazer (até três ações). Números, gráficos e explicações
  ficam em **Ver detalhes**.
- **Mostrar termos técnicos** exibe o nome formal de cada campo.
- **Minhas fichas** funciona sem cadastro, neste navegador. Quem quiser pode
  entrar com a conta Google para guardá-las na nuvem.
- Há ainda glossário, a aba **Como a TIGA foi construída?** e **Contato**.

## O que tem neste repositório

| Pasta | Conteúdo |
| --- | --- |
| [`tiga-web/`](tiga-web/) | Ferramenta web (HTML, CSS e JavaScript), sem dependências. Conta Google e banco (Supabase) são opcionais. |
| [`Qualificação_mestrado/`](Qualificação_mestrado/) | Fonte LaTeX da qualificação e o PDF compilado (`main.pdf`). A dissertação é escrita no Overleaf e não está neste repositório. |

## Usar sem internet

O arquivo [`tiga-web/dist/tiga.html`](tiga-web/dist/tiga.html) é a ferramenta
inteira num arquivo só: baixe e abra com duplo clique. Nesse modo não há login.

## Rodar o site no computador

Abra `tiga-web/index.html` no navegador, ou:

```bash
cd tiga-web
python3 -m http.server 8765
```

Depois acesse `http://localhost:8765/`.

Depois de editar qualquer arquivo em `tiga-web/assets/`, rode `python3 build.py`
dentro de `tiga-web/` para regenerar o arquivo único.

## Compilar a qualificação (LaTeX)

```bash
cd Qualificação_mestrado
make
```

O modelo é o do PPGInf/UFPR. Se preferir não instalar TeX, use o `main.pdf` deste repositório ou importe os `.tex` no [Overleaf](https://www.overleaf.com/).
