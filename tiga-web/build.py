#!/usr/bin/env python3
"""
Gera versões de arquivo único do TIGA a partir dos fontes separados.

    python3 build.py

Saídas em dist/:
  tiga.html           página completa e autossuficiente (abre com duplo clique,
                      serve para hospedar em qualquer lugar: GitHub Pages, Netlify,
                      pendrive, anexo de e-mail)
  tiga-artifact.html  o mesmo conteúdo sem as tags <!doctype>, <html>, <head> e
                      <body>, no formato que a publicação como Artifact espera

Também carimba em index.html a versão de cada CSS e JS (?v=hash do conteúdo). O
GitHub Pages manda o navegador guardar os arquivos por 10 minutos: sem o carimbo,
quem volta ao site logo após uma publicação pode receber HTML novo com JS velho.
O hash só muda quando o arquivo muda, então rodar de novo não altera nada.

Os fontes em assets/ continuam sendo a fonte da verdade. Edite lá e rode de novo
antes de publicar.
"""
import hashlib
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
DIST = ROOT / "dist"
CSS = "assets/css/styles.css"
SCRIPTS = ("assets/js/content.js", "assets/js/tables.js",
           "assets/js/cloud.js", "assets/js/app.js")


def read(rel: str) -> str:
    path = ROOT / rel
    if not path.exists():
        sys.exit(f"arquivo não encontrado: {rel}")
    return path.read_text(encoding="utf-8")


def stamp(html: str) -> str:
    """Atualiza o ?v= de cada arquivo em index.html e devolve o HTML."""
    for rel in (CSS, *SCRIPTS):
        version = hashlib.sha256((ROOT / rel).read_bytes()).hexdigest()[:10]
        html, found = re.subn(
            rf'"{re.escape(rel)}(\?v=\w+)?"', f'"{rel}?v={version}"', html
        )
        if found != 1:
            sys.exit(f"esperava uma referência a {rel} em index.html, achei {found}")
    (ROOT / "index.html").write_text(html, encoding="utf-8")
    return html


def build() -> None:
    css = read(CSS)
    js = "\n".join(read(f) for f in SCRIPTS)
    # Daqui em diante os caminhos não levam mais o carimbo: tudo vira embutido.
    html = re.sub(r"\?v=\w+", "", stamp(read("index.html")))

    # O CSS entra no lugar do <link>, preservando a ordem em relação às fontes.
    html = html.replace(
        f'<link rel="stylesheet" href="{CSS}">',
        f"<style>\n{css}\n</style>",
        1,
    )

    # Os <script src> viram um só bloco embutido.
    # O replacement precisa ser uma função: como string, o re.sub trataria as
    # sequências \n do próprio JavaScript como escapes e corromperia o código.
    html = re.sub(
        "".join(rf'\s*<script src="{re.escape(f)}"></script>' for f in SCRIPTS),
        lambda _m: "\n  <script>\n" + js + "\n  </script>",
        html,
        count=1,
    )

    if "assets/" in html:
        sys.exit("sobrou referência a assets/ no HTML: verifique os nomes dos arquivos")

    DIST.mkdir(exist_ok=True)
    (DIST / "tiga.html").write_text(html, encoding="utf-8")

    # Versão para Artifact: só o miolo, sem as tags de documento.
    head = re.search(r"<head>(.*?)</head>", html, re.S).group(1)
    body = re.search(r"<body>(.*?)</body>", html, re.S).group(1)
    keep = "\n".join(
        line
        for line in head.splitlines()
        # charset e viewport já vêm do invólucro do Artifact
        if not re.search(r'name="viewport"|charset=', line)
    ).strip()
    (DIST / "tiga-artifact.html").write_text(f"{keep}\n{body}", encoding="utf-8")

    for name in ("tiga.html", "tiga-artifact.html"):
        size = (DIST / name).stat().st_size
        print(f"dist/{name}: {size / 1024:.0f} KB")


if __name__ == "__main__":
    build()
