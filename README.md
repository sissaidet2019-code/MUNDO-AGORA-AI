# 🌎 MUNDO AGORA AI

**Portal de notícias com inteligência artificial.**

O MUNDO AGORA AI é um projeto de portal de notícias automatizado. Seu agente de IA pesquisa informações públicas, compara fontes, produz matérias originais em português e gera imagens ilustrativas.

## 🚀 Funcionalidades

- Publicação automática de notícias.
- Pesquisa na internet com ferramenta de busca.
- Matérias organizadas por categorias.
- Repórteres virtuais com personalidades próprias.
- Geração de imagens ilustrativas por IA.
- Links para as fontes consultadas.
- Layout responsivo para computadores e celulares.
- Estrutura preparada para PWA.
- Automação com GitHub Actions.

## 📰 Repórteres virtuais

| Repórter | Especialidade |
|---|---|
| Lucas Martins | Tecnologia |
| Ana Clara | Brasil e política |
| Gabriel Costa | Mundo e economia |
| Mariana Alves | Ciência e meio ambiente |

Os repórteres são personagens fictícios criados por inteligência artificial.

## 📁 Estrutura do projeto

```text
mundo-agora-ai/
├── .github/
│   └── workflows/
│       └── redacao-automatica.yml
├── agent/
│   ├── publish.js
│   └── reporters.js
├── site/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── manifest.json
│   ├── data/
│   │   └── articles.json
│   └── images/
├── package.json
└── README.md
```

## ⚙️ Configuração

### 1. Requisitos

- Conta no GitHub.
- Acesso à API da OpenAI.
- Node.js 22 ou superior para execução local.

### 2. Configurar a chave da API

No GitHub, entre no repositório e acesse:

**Settings → Secrets and variables → Actions**

Crie um secret com o nome:

`OPENAI_API_KEY`

Cole o valor da sua chave da API da OpenAI.

Nunca coloque sua chave de API nos arquivos HTML, CSS ou JavaScript públicos.

### 3. Configurar o GitHub Pages

Acesse:

**Settings → Pages**

Em Build and deployment, selecione:

`GitHub Actions`

### 4. Executar a redação automática

Entre na aba:

**Actions → Redação Automática → Run workflow**

O agente também está configurado para executar automaticamente a cada seis horas.

## 🖥️ Publicação do site

O conteúdo da pasta `site/` é publicado pelo GitHub Pages.

Depois da primeira publicação, o GitHub fornecerá o endereço público do portal.

## 🔐 Segurança e transparência

- A chave da API deve permanecer nos GitHub Secrets.
- As matérias devem apresentar links para suas fontes.
- Os repórteres são personagens virtuais.
- Conteúdos produzidos por IA devem ser identificados.
- Imagens geradas por IA são ilustrativas e não devem ser apresentadas como registros documentais.
- Notícias importantes devem passar por revisão humana antes da publicação.

## ⚠️ Observações

A geração de textos, pesquisas e imagens pode gerar custos de utilização da API, cobrados separadamente da assinatura do ChatGPT.

O projeto utiliza GitHub Pages para hospedagem e GitHub Actions para automação.

---

**MUNDO AGORA AI — Informação, tecnologia e inteligência artificial.**
