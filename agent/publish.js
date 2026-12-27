
import OpenAI from "openai";
import fs from "node:fs/promises";
import crypto from "node:crypto";
import { escolherReporter } from "./reporters.js";

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const MODEL = process.env.OPENAI_MODEL || "gpt-6-luna";
const IMAGE_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2.5-flare";

const DATA = "site/data/articles.json";
const IMAGE_DIR = "site/images";

await fs.mkdir("site/data", { recursive: true });
await fs.mkdir(IMAGE_DIR, { recursive: true });

let anteriores = [];

try {
  anteriores = JSON.parse(
    await fs.readFile(DATA, "utf8")
  );
} catch {}

const temas = [
  "acontecimentos recentes no Brasil",
  "acontecimentos internacionais",
  "novidades em tecnologia e inteligência artificial",
  "descobertas científicas",
  "economia mundial",
  "meio ambiente"
];

const tema = temas[
  Math.floor(Date.now() / 21600000) % temas.length
];

console.log("Iniciando pesquisa:", tema);

const prompt = `
Você é o editor-chefe do portal brasileiro MUNDO AGORA AI.

Pesquise na internet usando a ferramenta de busca.
Tema: ${tema}.

Escolha um acontecimento recente e relevante.

Títulos já publicados:
${anteriores.slice(0, 60).map(a => a.title).join("\n")}

REGRAS:
1. Consulte fontes públicas e confiáveis.
2. Prefira documentos oficiais e fontes primárias.
3. Compare pelo menos duas fontes independentes.
4. Nunca invente fatos, números ou declarações.
5. Não copie artigos de outros portais.
6. Diferencie fatos confirmados de informações em apuração.
7. Não publique se não encontrar fontes suficientes.
8. Escreva em português brasileiro.
9. Crie uma matéria original com 4 a 7 parágrafos.
10. Não use títulos enganosos ou sensacionalistas.

Retorne somente JSON:

{
 "skip": false,
 "title": "Título da matéria",
 "subtitle": "Subtítulo",
 "category": "Tecnologia",
 "summary": "Resumo",
 "body": [
   "Primeiro parágrafo",
   "Segundo parágrafo",
   "Terceiro parágrafo",
   "Quarto parágrafo"
 ],
 "image_prompt": "Detailed editorial illustration in English, no text",
 "sources": [
   {
     "title": "Título da fonte",
     "publisher": "Organização",
     "url": "URL original"
   }
 ]
}

Categorias permitidas:
Tecnologia, Brasil, Mundo, Economia, Ciência,
Política, Meio ambiente e Saúde.

Se não houver informação suficiente:
{"skip":true,"reason":"Motivo"}
`;

const response = await ai.responses.create({
  model: MODEL,
  tools: [{ type: "web_search" }],
  input: prompt
});

let output = response.output_text || "";

output = output
  .replace(/^```json/i, "")
  .replace(/```$/i, "")
  .trim();

const inicio = output.indexOf("{");
const fim = output.lastIndexOf("}");

if (inicio < 0 || fim < 0) {
  throw new Error("A IA não retornou JSON válido.");
}

const materia = JSON.parse(
  output.substring(inicio, fim + 1)
);

if (materia.skip) {
  console.log("Publicação cancelada:", materia.reason);
  process.exit(0);
}

if (
  !materia.title ||
  !Array.isArray(materia.body) ||
  !Array.isArray(materia.sources)
) {
  throw new Error("Matéria incompleta.");
}

const fontes = materia.sources.filter(s => {
  try {
    const u = new URL(s.url);
    return ["https:", "http:"].includes(u.protocol);
  } catch {
    return false;
  }
});

const fontesUnicas = [
  ...new Map(fontes.map(f => [f.url, f])).values()
];

if (fontesUnicas.length < 2) {
  throw new Error("Fontes insuficientes. Matéria não publicada.");
}

const assinatura = materia.title
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, " ")
  .trim();

const duplicada = anteriores.some(a =>
  a.title.toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim() === assinatura
);

if (duplicada) {
  console.log("Matéria duplicada. Publicação ignorada.");
  process.exit(0);
}

const reporter = escolherReporter(materia.category);

const imagemPrompt = `
Create a professional editorial illustration for a Brazilian
digital news publication.

Subject: ${materia.image_prompt || materia.title}

Landscape 16:9 composition.
Premium editorial photography aesthetic.
Realistic lighting and detailed environment.
Professional visual storytelling.
No text, no letters, no logos, no watermark.
Illustrative image, not documentary evidence.
`;

console.log("Criando imagem da matéria...");

const imagem = await ai.images.generate({
  model: IMAGE_MODEL,
  prompt: imagemPrompt,
  size: "1536x1024"
});

const base64 = imagem.data?.[0]?.b64_json;

if (!base64) {
  throw new Error("Não foi possível gerar a imagem.");
}

const slug = crypto.randomUUID();
const nomeImagem = `${slug}.png`;

await fs.writeFile(
  `${IMAGE_DIR}/${nomeImagem}`,
  Buffer.from(base64, "base64")
);

const novaMateria = {
  id: slug,
  title: materia.title,
  subtitle: materia.subtitle || "",
  category: materia.category || "Mundo",
  summary: materia.summary || "",
  body: materia.body,
  image: `images/${nomeImagem}`,
  image_caption: "Imagem ilustrativa gerada por inteligência artificial.",
  reporter: {
    id: reporter.id,
    name: reporter.name,
    role: reporter.role,
    initials: reporter.initials,
    color: reporter.color
  },
  sources: fontesUnicas,
  published_at: new Date().toISOString(),
  disclosure: "Matéria produzida com auxílio de inteligência artificial. Repórter fictício."
};

anteriores.unshift(novaMateria);
anteriores = anteriores.slice(0, 250);

await fs.writeFile(
  DATA,
  JSON.stringify(anteriores, null, 2),
  "utf8"
);

console.log("MATÉRIA PUBLICADA!");
console.log("Título:", materia.title);
console.log("Repórter:", reporter.name);
console.log("Imagem:", nomeImagem);
console.log("Fontes:", fontesUnicas.length);
