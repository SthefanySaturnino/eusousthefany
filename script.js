const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s),
  r = document.documentElement;
$("#pular").onclick = () => $("#intro").remove();
setTimeout(() => $("#intro")?.remove(), 2600);
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const palavras = ["Propósito", "Qualidade", "Acessibilidade", "Curiosidade", "Pessoas"];
let i = 0;
setInterval(() => {
  if (!calmo && !r.classList.contains("parado")) $("#palavra").textContent = palavras[++i % palavras.length];
}, 2200);
function marca() {
  const cv = !$("#curriculo").hidden;
  let at = "inicio";
  if (cv) at = "curriculo";
  else
    ["inicio", "sobre", "projetos", "contato"].forEach((id) => {
      if ($("#" + id).getBoundingClientRect().top < innerHeight * 0.45) at = id;
    });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) at = "contato";
  $$("nav a").forEach((a) => a.classList.toggle("on", a.hash === "#" + at));
}
function rota() {
  const cv = location.hash === "#curriculo";
  $("#curriculo").hidden = !cv;
  $("#home").hidden = cv;
  if (cv) scrollTo(0, 0);
  else if (location.hash) $(location.hash)?.scrollIntoView();
  $("#links").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
  marca();
}
addEventListener("hashchange", rota);
addEventListener("scroll", marca, { passive: true });
rota();
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
$$("[data-f]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-f]").forEach((o) => o.setAttribute("aria-pressed", o === b));
      $$("[data-cat]").forEach((li) => (li.hidden = b.dataset.f !== "todos" && li.dataset.cat !== b.dataset.f));
    }),
);
$$("[data-m]").forEach((b) => (b.onclick = () => document.getElementById(b.dataset.m).showModal()));
$$("dialog").forEach((d) =>
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  }),
);
$$("[data-contato]").forEach(
  (b) =>
    (b.onclick = (e) => {
      e.preventDefault();
      $("#janela").showModal();
    }),
);
$("#copiar").onclick = (e) => {
  const b = e.target;
  navigator.clipboard
    .writeText($("#email").textContent)
    .then(() => (b.textContent = "E-mail copiado"))
    .catch(() => {
      getSelection().selectAllChildren($("#email"));
      b.textContent = "Selecionado, é só copiar";
    });
};
$("#acc").onclick = () => {
  $("#painel").hidden = !$("#painel").hidden;
  $("#acc").setAttribute("aria-expanded", !$("#painel").hidden);
};
$("#libras").onclick = () => {
  const w = $("[vw-access-button]");
  if (w && window.VLibras) {
    w.click();
    return;
  }
  const a = $("#aviso");
  a.textContent = "A tradução em Libras não carregou aqui. Ela depende da versão publicada no seu site.";
  a.hidden = false;
  setTimeout(() => (a.hidden = true), 4000);
};
const grupos = [
  ["claro", "escuro"],
  ["invertido", "satalta", "satbaixa", "cinza"],
  ["regua", "mascara"],
];
function liga(a, on) {
  r.classList.toggle(a, on);
  $(`[data-a="${a}"]`).setAttribute("aria-pressed", on);
  if (a === "voz" && !on) window.speechSynthesis?.cancel();
}
$$("[data-a]").forEach(
  (b) =>
    (b.onclick = () => {
      const a = b.dataset.a,
        on = !r.classList.contains(a);
      if (on) grupos.find((g) => g.includes(a))?.forEach((o) => liga(o, false));
      liga(a, on);
    }),
);
$(".reset").onclick = () => $$("[data-a]").forEach((b) => liga(b.dataset.a, false));
addEventListener("pointermove", (e) => {
  const g = $("#guia");
  g.style.top = e.clientY - g.offsetHeight / 2 + "px";
});
addEventListener("click", (e) => {
  const t = e.target.closest("h1,h2,h3,h4,p,li,dd");
  if (r.classList.contains("voz") && t && window.speechSynthesis) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t.textContent);
    u.lang = "pt-BR";
    speechSynthesis.speak(u);
  }
});
