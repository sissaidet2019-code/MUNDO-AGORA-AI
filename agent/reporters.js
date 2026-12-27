
export const reporters = [
  {
    id: "lucas",
    name: "Lucas Martins",
    role: "Repórter de Tecnologia",
    specialty: "Tecnologia e inteligência artificial",
    initials: "LM",
    color: "#8875ff"
  },
  {
    id: "ana",
    name: "Ana Clara",
    role: "Repórter Brasil",
    specialty: "Brasil e política",
    initials: "AC",
    color: "#ed729a"
  },
  {
    id: "gabriel",
    name: "Gabriel Costa",
    role: "Correspondente Internacional",
    specialty: "Notícias internacionais e economia",
    initials: "GC",
    color: "#39b9e8"
  },
  {
    id: "mariana",
    name: "Mariana Alves",
    role: "Repórter de Ciência",
    specialty: "Ciência e meio ambiente",
    initials: "MA",
    color: "#39c99b"
  }
];

export function escolherReporter(categoria) {
  const mapa = {
    Tecnologia: "lucas",
    Brasil: "ana",
    Política: "ana",
    Mundo: "gabriel",
    Economia: "gabriel",
    Ciência: "mariana",
    "Meio ambiente": "mariana",
    Saúde: "mariana"
  };

  return reporters.find(
    r => r.id === (mapa[categoria] || "gabriel")
  );
}
