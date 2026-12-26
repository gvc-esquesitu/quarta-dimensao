/* =====================================================
   TEXTOS QUE VC PODE MUDAR À VONTADE
   ===================================================== */

// Flores da seção "a garota mais incrível".
// Dica: troque por detalhes reais dela (a risada, uma mania, um jeito de falar).
const DETALHES = [
  "seu jeitinho quieto. eu gosto dele tbm, ta",
  "vc sendo vc, sem forçar nada. é a minha versão favorita",
  "sua aparência. nss. sem condições, minha gata",
  "os detalhes pequenos q vc nem percebe e eu fico reparando",
  "sua personalidade. não existe outra igual, ja conferi nas 4 dimensões",
  "o fato de vc existir e ainda ser minha namorada. eu dei muita sorte kskks"
];

// Cada botão da central: as linhas da resposta e a mensagem pronta pro WhatsApp.
const PEDIDOS = {
  saudade: {
    linhas: ["eu tbm to. provavelmente mais, mas n vou brigar por isso kskks",
             "se quiser matar um pouquinho, me chama. pode ser só um \"oi\""],
    mensagem: "to com saudade"
  },
  abraco: {
    linhas: ["abraço reservado no seu nome 🌿",
             "por enquanto vai esse virtual: bem apertado, demorado, e eu não solto primeiro",
             "o de verdade fico te devendo ate a gente se ver"],
    mensagem: "quero um abraço"
  },
  carinho: {
    linhas: ["vem cá, minha princesa",
             "imagina eu fazendo cafuné e falando besteira baixinho ate vc rir",
             "vc merece carinho sem ter q fazer nada pra isso"],
    mensagem: "preciso de carinho"
  },
  comida: {
    linhas: ["Solicitação recebida.",
             "Consultando orçamento do namorado...",
             "Situação financeira: complicada.",
             "Vontade de te agradar: absurda.",
             "Resultado: vamos dar um jeito KSKKSK"],
    mensagem: "quero comer alguma coisa (ja consultou o orçamento?)"
  },
  contar: {
    linhas: ["opa, to todo ouvidos",
             "pode ser fofoca, coisa séria, ou uma coisa aleatória q vc viu. tudo me interessa se vem de vc"],
    mensagem: "quero te contar uma coisa"
  },
  preciso: {
    linhas: ["to aqui. de verdade",
             "não precisa explicar direito nem saber por onde começar. me manda mensagem, e se eu demorar um pouco, eu vou responder",
             "se for coisa séria ou urgente, me liga e chama tbm um adulto de confiança, ta? quero vc bem e segura"],
    mensagem: "preciso de vc"
  }
};

const RECADOS_LUA = [
  "a lua ta bonita. mas vc ganha",
  "ja bebeu água hoje? vai la",
  "se for tarde, vai descansar, minha gata"
];

/* =====================================================
   DAQUI PRA BAIXO É O FUNCIONAMENTO
   ===================================================== */
const $ = (seletor) => document.querySelector(seletor);
const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

// Estrelinhas do céu
for (let i = 0; i < 55; i++) {
  const estrela = document.createElement("i");
  estrela.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 5}s`;
  $("#ceu").appendChild(estrela);
}

// Entrada suave das seções e bolinha ativa na navegação
const aoAparecer = new IntersectionObserver((itens) => {
  itens.forEach((item) => item.isIntersecting && item.target.classList.add("visivel"));
}, { threshold: 0.08 });
document.querySelectorAll(".aparece").forEach((el) => aoAparecer.observe(el));

const aoTrocar = new IntersectionObserver((itens) => {
  itens.forEach((item) => {
    if (!item.isIntersecting) return;
    document.querySelectorAll(".trilha a").forEach((a) =>
      a.classList.toggle("ativa", a.hash === "#" + item.target.id));
  });
}, { rootMargin: "-50% 0px -50% 0px" });
document.querySelectorAll(".secao").forEach((s) => aoTrocar.observe(s));

// Lua
let recado = 0;
$("#lua").addEventListener("click", () => {
  $("#recado-lua").textContent = RECADOS_LUA[recado++ % RECADOS_LUA.length];
});

// Medidor de amor
const MEDIDAS = [
  "1D: uma linha... acabou a linha",
  "2D: desenhei num papel. acabou o papel",
  "3D: tentei encher o quarto. não coube",
  "4D: a quarta dimensão pediu pra sair KSKKSK",
  "resultado: impossível medir. é amor demais, desiste"
];
let medida = 0;
$("#medir").addEventListener("click", () => {
  if (medida === MEDIDAS.length) { medida = 0; $("#medidor").innerHTML = ""; }
  const p = document.createElement("p");
  p.textContent = MEDIDAS[medida++];
  $("#medidor").appendChild(p);
  $("#medir").textContent =
    medida === MEDIDAS.length ? "medir de novo" : "tentar na próxima dimensão";
});

// Central de atendimento
let esperas = [];
$("#opcoes").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;
  const pedido = PEDIDOS[botao.dataset.pedido];

  document.querySelectorAll("#opcoes button").forEach((b) =>
    b.setAttribute("aria-pressed", b === botao));
  esperas.forEach(clearTimeout);
  const caixa = $("#resposta-texto");
  caixa.innerHTML = "";
  $("#resposta").hidden = false;

  // o pedido de comida "carrega" linha por linha
  const atraso = botao.dataset.pedido === "comida" && !semAnimacao ? 900 : 0;
  esperas = pedido.linhas.map((linha, i) => setTimeout(() => {
    const p = document.createElement("p");
    p.textContent = linha;
    caixa.appendChild(p);
  }, i * atraso));

  // wa.me sem número: ela escolhe o contato, então seu telefone não fica público
  $("#resposta-enviar").href = "https://wa.me/?text=" + encodeURIComponent(pedido.mensagem);
  $("#resposta").scrollIntoView({ behavior: semAnimacao ? "auto" : "smooth", block: "nearest" });
});

// Flores
DETALHES.forEach((texto, i) => {
  const botao = document.createElement("button");
  botao.setAttribute("aria-label", "flor " + (i + 1));
  botao.innerHTML = '<svg><use href="#flor"/></svg>';
  botao.addEventListener("click", () => {
    botao.classList.add("aberta");
    $("#detalhe").textContent = texto;
  });
  $("#canteiro").appendChild(botao);
});

// Envelope
$("#envelope").addEventListener("click", () => {
  $("#carta").hidden = false;
  $("#envelope").hidden = true;
});

// Telas por cima (modo quietinha e bilhete)
let focoAnterior;
function abrir(tela) {
  focoAnterior = document.activeElement;
  tela.hidden = false;
  document.body.classList.add("travado");
  tela.querySelector("button").focus({ preventScroll: true });
}
function fechar(tela) {
  tela.hidden = true;
  document.body.classList.remove("travado");
  focoAnterior?.focus({ preventScroll: true });
}
$("#silencio").addEventListener("click", () => abrir($("#quieto")));
$("#sair-quieto").addEventListener("click", () => fechar($("#quieto")));
$("#fechar-bilhete").addEventListener("click", () => fechar($("#bilhete")));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".quieto:not([hidden])").forEach(fechar);
});

// Três estrelinhas escondidas
let achadas = 0;
document.querySelectorAll(".segredo").forEach((estrela) => {
  estrela.addEventListener("click", () => {
    if (estrela.classList.contains("achada")) return;
    estrela.classList.add("achada");
    achadas++;
    $("#aviso").textContent = `estrelinha ${achadas} de 3`;
    setTimeout(() => {
      $("#aviso").textContent = "";
      if (achadas === 3) abrir($("#bilhete"));
    }, 1400);
  });
});

// Hipercubo: 16 pontos em 4D, projetados em 3D e depois na tela
const tela = $("#hipercubo");
const ctx = tela.getContext("2d");
const pontos = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((b) => (i >> b) & 1 ? 1 : -1));
let giro = 0.6, inclinacao = 0.4, arrastando = null, visivel = false, quadro;

const rodar = (p, a, b, angulo) => {
  const x = p[a], y = p[b];
  p[a] = x * Math.cos(angulo) - y * Math.sin(angulo);
  p[b] = x * Math.sin(angulo) + y * Math.cos(angulo);
};

function desenhar() {
  const projetados = pontos.map((original) => {
    const p = [...original];
    rodar(p, 0, 3, giro);
    rodar(p, 0, 2, giro * 0.6);
    rodar(p, 1, 2, inclinacao);
    const k4 = 3 / (3.2 - p[3]);
    const k3 = 4 / (4.5 - p[2] * k4);
    return [300 + p[0] * k4 * k3 * 105, 300 + p[1] * k4 * k3 * 105];
  });
  ctx.clearRect(0, 0, 600, 600);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(166,154,185,.8)";
  ctx.beginPath();
  // liga os pontos que diferem em uma única coordenada
  for (let i = 0; i < 16; i++)
    for (let b = 0; b < 4; b++) {
      const j = i ^ (1 << b);
      if (j > i) { ctx.moveTo(...projetados[i]); ctx.lineTo(...projetados[j]); }
    }
  ctx.stroke();
  ctx.fillStyle = "#D5D2C9";
  projetados.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); });
}

function animar() {
  if (!arrastando) giro += 0.005;
  desenhar();
  if (visivel) quadro = requestAnimationFrame(animar);
}
// só anima quando está na tela, pra não gastar bateria
new IntersectionObserver(([item]) => {
  visivel = item.isIntersecting;
  cancelAnimationFrame(quadro);
  if (visivel && !semAnimacao) animar();
}).observe(tela);
desenhar();

tela.addEventListener("pointerdown", (e) => { arrastando = [e.clientX, e.clientY]; tela.setPointerCapture(e.pointerId); });
tela.addEventListener("pointermove", (e) => {
  if (!arrastando) return;
  giro += (e.clientX - arrastando[0]) * 0.01;
  inclinacao += (e.clientY - arrastando[1]) * 0.01;
  arrastando = [e.clientX, e.clientY];
  desenhar();
});
["pointerup", "pointercancel"].forEach((t) => tela.addEventListener(t, () => (arrastando = null)));
