# Low-Poly City
Jogo de mundo aberto em low poly, em desenvolvimento contínuo. Consulte PROGRESS.md para o que já foi feito e o que falta.

## Como jogar
- Publique a pasta inteira no GitHub Pages (o ponto de entrada é index.html, autossuficiente) ou sirva localmente com `python -m http.server 8000` e abra http://localhost:8000.
- index.html é gerado por `python3 build.py` a partir de template.html, style.css, errors.js, vendor/three.full.js e dos módulos listados em build.py. Não edite index.html à mão.
- index-modular.html carrega os módulos separados (desenvolvimento).

## Controles
- WASD/setas: mover; mouse: câmera; E: interagir; F: Veículo/Entrar-sair; J: trocar de personagem; G: celular; M: mapa; Enter/Esc/Espaço/clique: pular cutscene.

## Créditos
- GzeeScriptsDev — Desenvolvedor geral
- Claude (Anthropic) — Analista de erros
- Matheus Ferreira — Beta tester
