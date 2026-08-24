/**
 * Navegação lateral compartilhada por todas as páginas do site.
 * Mantém um único ponto de verdade para os links dos cursos.
 */

export const MENU = [
  {
    grupo: "UTFPR-PG",
    itens: [
      { href: "curso1.html", nome: "Ciências Biológicas" },
      { href: "curso2.html", nome: "Engenharia de Produção" },
      { href: "curso3.html", nome: "Análise e Desenv. de Sistemas" },
      { href: "curso4.html", nome: "Engenharia Mecânica" },
      { href: "curso5.html", nome: "Automação Industrial" },
      { href: "curso6.html", nome: "Ciência da Computação" },
    ],
  },
  {
    grupo: "UEPG",
    itens: [
      { href: "curso11.html", nome: "Medicina" },
      { href: "curso22.html", nome: "Direito" },
      { href: "curso33.html", nome: "Engenharia de Software" },
      { href: "curso44.html", nome: "Administração" },
      { href: "curso55.html", nome: "Farmácia" },
      { href: "curso66.html", nome: "Engenharia de Computação" },
    ],
  },
];

function paginaAtual() {
  const arquivo = window.location.pathname.split("/").pop();
  return arquivo === "" ? "index.html" : arquivo;
}

function link(href, texto, seta) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = texto;
  if (href === paginaAtual()) a.classList.add("ativo");
  if (seta) {
    const span = document.createElement("span");
    span.className = "seta";
    span.textContent = "▾";
    a.appendChild(span);
  }
  return a;
}

const ICONES_SVG = {
  lua: `<svg class="icone-lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  sol: `<svg class="icone-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  trofeu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  espada: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/></svg>`,
};

/** Aplica o tema salvo (ou o padrão escuro) na tag <html>. */
function temaAtual() {
  return document.documentElement.getAttribute("data-tema") === "claro" ? "claro" : "escuro";
}

/** Botão que alterna entre tema escuro (lua) e tema claro (sol). */
function botaoTema() {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "icone-topo icone-tema";
  botao.innerHTML = ICONES_SVG.lua + ICONES_SVG.sol;
  botao.setAttribute("aria-label", "Alternar entre modo escuro e modo claro");

  const atualizarRotulo = () => {
    const claro = temaAtual() === "claro";
    botao.setAttribute(
      "aria-label",
      claro ? "Mudar para modo escuro" : "Mudar para modo claro",
    );
  };
  atualizarRotulo();

  botao.addEventListener("click", () => {
    const novoTema = temaAtual() === "claro" ? "escuro" : "claro";
    document.documentElement.setAttribute("data-tema", novoTema);
    try {
      localStorage.setItem("tema", novoTema);
    } catch (erro) {
      /* localStorage indisponível — o tema simplesmente não persiste */
    }
    atualizarRotulo();
  });

  return botao;
}

/** Atalho em ícone que leva a outra página (troféu → ranking, espada → comparar). */
function iconeAtalho(href, classe, svg, rotulo) {
  const a = document.createElement("a");
  a.href = href;
  a.className = `icone-topo ${classe}`;
  a.innerHTML = svg;
  a.setAttribute("aria-label", rotulo);
  a.title = rotulo;
  return a;
}

/** Barra fixa no canto superior direito: tema, ranking e comparar cursos. */
export function montarBarraSuperior() {
  const barra = document.createElement("div");
  barra.className = "barra-topo";
  barra.append(
    botaoTema(),
    iconeAtalho("ranking.html", "icone-trofeu", ICONES_SVG.trofeu, "Ver ranking dos cursos"),
    iconeAtalho(
      "comparar.html",
      "icone-espada",
      ICONES_SVG.espada,
      "Comparar cursos lado a lado",
    ),
  );
  document.body.prepend(barra);
}

export function montarNavegacao() {
  const topo = document.createElement("section");
  topo.className = "topo";
  const botao = document.createElement("button");
  botao.className = "btn-menu";
  botao.type = "button";
  botao.setAttribute("aria-label", "Abrir menu de navegação");
  botao.textContent = "☰";
  topo.appendChild(botao);

  const backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";

  const painel = document.createElement("nav");
  painel.id = "menu-lateral";
  painel.setAttribute("aria-label", "Navegação principal");

  const fechar = document.createElement("button");
  fechar.className = "fechar";
  fechar.type = "button";
  fechar.setAttribute("aria-label", "Fechar menu");
  fechar.textContent = "✖";

  const marca = document.createElement("p");
  marca.className = "marca";
  marca.textContent = "Cotas Públicas · 2016–2025";

  const lista = document.createElement("ul");
  lista.className = "nav";

  [
    { href: "index.html", nome: "Início" },
    { href: "ranking.html", nome: "Ranking" },
    { href: "comparar.html", nome: "Comparar cursos" },
    { href: "sobre.html", nome: "Sobre" },
  ].forEach((item) => {
    const li = document.createElement("li");
    li.appendChild(link(item.href, item.nome));
    lista.appendChild(li);
  });

  MENU.forEach((grupo) => {
    const li = document.createElement("li");
    li.className = "menu-item-has-children";
    const gatilho = document.createElement("a");
    gatilho.href = "#";
    gatilho.className = "menu-link";
    gatilho.textContent = grupo.grupo;
    const seta = document.createElement("span");
    seta.className = "seta";
    seta.textContent = "▾";
    gatilho.appendChild(seta);

    const submenu = document.createElement("ul");
    submenu.className = "submenu";
    grupo.itens.forEach((item) => {
      const subLi = document.createElement("li");
      subLi.appendChild(link(item.href, item.nome));
      submenu.appendChild(subLi);
      if (item.href === paginaAtual()) li.classList.add("active");
    });

    gatilho.addEventListener("click", (evento) => {
      evento.preventDefault();
      painel.querySelectorAll(".menu-item-has-children").forEach((outro) => {
        if (outro !== li) outro.classList.remove("active");
      });
      li.classList.toggle("active");
    });

    li.append(gatilho, submenu);
    lista.appendChild(li);
  });

  painel.append(fechar, marca, lista);
  document.body.prepend(topo, backdrop, painel);
  montarBarraSuperior();

  const abrir = () => {
    painel.classList.add("ativo");
    backdrop.classList.add("ativo");
  };
  const fecharMenu = () => {
    painel.classList.remove("ativo");
    backdrop.classList.remove("ativo");
  };
  botao.addEventListener("click", abrir);
  fechar.addEventListener("click", fecharMenu);
  backdrop.addEventListener("click", fecharMenu);
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharMenu();
  });
}

export function montarRodape() {
  const rodape = document.createElement("footer");
  rodape.className = "site-footer";
  rodape.innerHTML = `
    <div class="container footer-container">
      <div class="footer-col">
        <p class="footer-title">Concorrência em Cotas Públicas</p>
        <p class="footer-sub">UEPG / UTFPR-PG · 2016–2025 · trabalho acadêmico</p>
      </div>
      <div class="footer-col text-end">
        <p class="footer-sub">
          Dados de concorrência: informativos oficiais (CPS-UEPG e UTFPR-PG)<br />
          Salário médio: Portal Salário · CAGED/MTE e médias de mercado
        </p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2025 — Todos os direitos reservados</p>
    </div>`;
  document.body.appendChild(rodape);
}
