
const equipe = [
  {
    name: "Lucas Martins",
    role: "Tecnologia e inovação",
    initials: "LM",
    color: "#8875ff"
  },
  {
    name: "Ana Clara",
    role: "Brasil e política",
    initials: "AC",
    color: "#ed729a"
  },
  {
    name: "Gabriel Costa",
    role: "Correspondente internacional",
    initials: "GC",
    color: "#39b9e8"
  },
  {
    name: "Mariana Alves",
    role: "Ciência e meio ambiente",
    initials: "MA",
    color: "#39c99b"
  }
];

const cores = {
  Tecnologia: "#9581ff",
  Brasil: "#42c99a",
  Mundo: "#39b9e8",
  Economia: "#e8b94e",
  Ciência: "#c18cff",
  Política: "#ed729a",
  "Meio ambiente": "#42c99a",
  Saúde: "#46b7d8"
};

const equipeArea = document.getElementById("reporters");

equipe.forEach(r => {
  const div = document.createElement("div");
  div.className = "reporter";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.style.setProperty("--color", r.color);
  avatar.textContent = r.initials;

  const info = document.createElement("div");
  const nome = document.createElement("strong");
  nome.textContent = r.name;

  const cargo = document.createElement("small");
  cargo.textContent = r.role;

  info.append(nome, cargo);
  div.append(avatar, info);
  equipeArea.appendChild(div);
});

let materias = [];
let categoriaAtual = "Todas";

function renderizar() {
  const grid = document.getElementById("news");
  const pesquisa = document.getElementById("search")
    .value.toLowerCase();

  grid.replaceChildren();

  const lista = materias.filter(m => {
    const texto = [
      m.title,
      m.summary,
      m.category,
      m.reporter?.name
    ].join(" ").toLowerCase();

    return (
      (categoriaAtual === "Todas" ||
       m.category === categoriaAtual) &&
      texto.includes(pesquisa)
    );
  });

  document.getElementById("status").textContent =
    lista.length + " matérias encontradas";

  lista.forEach(m => {
    const card = document.createElement("article");
    card.className = "card";

    const imagem = document.createElement("img");
    imagem.src = m.image;
    imagem.alt = "Imagem ilustrativa";
    imagem.loading = "lazy";

    imagem.onerror = () => {
      imagem.style.display = "none";
    };

    const conteudo = document.createElement("div");
    conteudo.className = "card-content";

    const categoria = document.createElement("span");
    categoria.className = "category";
    categoria.style.setProperty(
      "--color",
      cores[m.category] || "#9581ff"
    );
    categoria.textContent = m.category;

    const titulo = document.createElement("h3");
    titulo.textContent = m.title;

    const resumo = document.createElement("p");
    resumo.textContent = m.summary;

    const autor = document.createElement("div");
    autor.className = "author";
    autor.textContent =
      "✦ " + (m.reporter?.name || "Redação AI") +
      " • REPÓRTER VIRTUAL";

    conteudo.append(categoria, titulo, resumo, autor);
    card.append(imagem, conteudo);

    card.onclick = () => abrirMateria(m);

    grid.appendChild(card);
  });
}

function abrirMateria(m) {
  const modal = document.getElementById("modal");
  const area = document.getElementById("article");

  area.replaceChildren();

  const titulo = document.createElement("h1");
  titulo.className = "article-title";
  titulo.textContent = m.title;

  const subtitulo = document.createElement("p");
  subtitulo.textContent = m.subtitle || m.summary;

  const imagem = document.createElement("img");
  imagem.className = "article-image";
  imagem.src = m.image;
  imagem.alt = "Imagem ilustrativa gerada por IA";

  const autor = document.createElement("p");
  autor.className = "author";
  autor.textContent =
    "Repórter virtual: " + (m.reporter?.name || "Redação AI");

  const texto = document.createElement("div");
  texto.className = "article-text";

  (m.body || []).forEach(paragrafo => {
    const p = document.createElement("p");
    p.textContent = paragrafo;
    texto.appendChild(p);
  });

  const fontes = document.createElement("div");
  fontes.className = "sources";

  const tituloFontes = document.createElement("strong");
  tituloFontes.textContent = "FONTES CONSULTADAS";
  fontes.appendChild(tituloFontes);

  (m.sources || []).forEach(f => {
    const link = document.createElement("a");

    link.href = f.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent =
      (f.title || "Consultar fonte") +
      " — " + (f.publisher || "");

    fontes.appendChild(link);
  });

  const aviso = document.createElement("p");
  aviso.className = "disclosure";
  aviso.textContent = m.disclosure ||
    "Conteúdo produzido com auxílio de inteligência artificial. Repórter fictício.";

  area.append(
    titulo,
    subtitulo,
    imagem,
    autor,
    texto,
    fontes,
    aviso
  );

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

document.getElementById("close").onclick = () => {
  document.getElementById("modal").style.display = "none";
  document.body.style.overflow = "";
};

document.getElementById("modal").onclick = e => {
  if (e.target.id === "modal") {
    e.currentTarget.style.display = "none";
    document.body.style.overflow = "";
  }
};

document.getElementById("search").addEventListener(
  "input", renderizar
);

document.getElementById("filters").onclick = e => {
  if (!e.target.dataset.cat) return;

  categoriaAtual = e.target.dataset.cat;

  document.querySelectorAll("#filters button").forEach(b => {
    b.classList.toggle("active", b === e.target);
  });

  renderizar();
};

async function carregarMaterias() {
  const status = document.getElementById("status");

  try {
    const resposta = await fetch(
      "data/articles.json?atualizacao=" + Date.now(),
      { cache: "no-store" }
    );

    if (!resposta.ok) throw new Error("Arquivo indisponível");

    materias = await resposta.json();

    if (!Array.isArray(materias)) {
      throw new Error("Formato inválido");
    }

    renderizar();

  } catch (erro) {
    materias = [];
    renderizar();
    status.textContent =
      "Aguardando a primeira publicação da redação AI.";
  }
}

carregarMaterias();
