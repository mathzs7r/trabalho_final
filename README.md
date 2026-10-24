# Concorrência de Cursos em Cotas Públicas — UEPG / UTFPR-PG (2016–2025)

Website de análise descritiva da concorrência (candidatos por vaga) em **cotas públicas**
no Vestibular de Verão da UEPG (2016–2025) e no Processo Seletivo da UTFPR — Câmpus Ponta
Grossa (2023–2025), com notas mínimas de aprovação e salário médio das profissões.

Além do painel principal (gráfico de linha comparando os 6 cursos da UEPG, tabela
filtrável e as 8 questões de análise), há **12 páginas individuais de curso** geradas por
um template único (`curso.js`), acessíveis pelo menu lateral.

Todo gráfico de linha tem um botão **Análise** que abre um painel lateral (`analise.js`)
com análise objetiva (tendência, oferta × procura, nota mínima). Há também **Ranking**,
**Comparador de cursos**, página **Sobre** e **assistente com IA** (Gemini + fallback local).

## Links

- Repositório: <https://github.com/mathzs7r/trabalho_final>
- GitHub Pages (se configurado): <https://mathzs7r.github.io/trabalho_final/>
- Versões relacionadas:
  - [PlanetaDosMacacos](https://github.com/mathzs7r/PlanetaDosMacacos)
  - [concorrencia-cotas-uepg](https://github.com/mathzs7r/concorrencia-cotas-uepg)
  - [cotas_publicas](https://github.com/mathzs7r/cotas_publicas)

## Tecnologias

- HTML5
- CSS com **Bootstrap 5** (via CDN) + `style.css`
- JavaScript (ES Modules, sem framework)
- **Chart.js 4**
- Google Gemini (assistente opcional)

## Estrutura

```
/
├── index.html          # painel principal
├── curso1..6.html      # cursos UTFPR-PG
├── curso11..66.html    # cursos UEPG
├── ranking.html / comparar.html / sobre.html
├── style.css, script.js, curso.js, analise.js
├── catalogo.js, ranking.js, comparar.js, sobre.js
├── conceitos.js, assistente.js, ia-config.js
├── nav.js, util.js
├── db.js               # base UEPG
├── db_utfpr.js         # base UTFPR-PG
└── README.md
```

## Como executar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

(Módulos ES exigem servidor HTTP — não abra via `file://`.)

## Autor

[mathzs7r](https://github.com/mathzs7r)
