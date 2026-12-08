import {
  LABEL_DIMENSAO,
  LIGACOES,
  TDM,
  type DimensaoId,
  type Nivel,
  type TdM,
} from "@/data/teoria-da-mudanca";

/**
 * Chaves dos elementos no mapa: "<prefixo>:<id>".
 * n = input, h = hipótese, a = atividade, o = output, c = outcome, i = impacto.
 * "h:g" representa o conjunto das hipóteses (ligação de nível, como as setas do PDF).
 */
export type Prefixo = "n" | "h" | "a" | "o" | "c" | "i";

export const PREFIXO_NIVEL: Record<Prefixo, Nivel> = {
  n: "inputs",
  h: "hipoteses",
  a: "atividades",
  o: "outputs",
  c: "outcomes",
  i: "impactos",
};

export const ORDEM_NIVEIS: Nivel[] = ["inputs", "hipoteses", "atividades", "outputs", "outcomes", "impactos"];

/** Cor de cada nível (HSL sem `hsl()`), afinada à paleta da plataforma. */
export const COR_NIVEL: Record<Nivel, { hsl: string; fg: string; linha?: string }> = {
  inputs: { hsl: "43 100% 52%", fg: "215 62% 25%", linha: "40 100% 38%" },
  hipoteses: { hsl: "26 77% 27%", fg: "0 0% 100%" },
  atividades: { hsl: "25 100% 57%", fg: "215 62% 25%" },
  outputs: { hsl: "178 40% 74%", fg: "215 62% 25%", linha: "177 44% 40%" },
  outcomes: { hsl: "200 100% 33%", fg: "0 0% 100%" },
  impactos: { hsl: "353 69% 49%", fg: "0 0% 100%" },
};

export const cor = (nivel: Nivel, alpha?: number) =>
  alpha === undefined ? `hsl(${COR_NIVEL[nivel].linha ?? COR_NIVEL[nivel].hsl})` : `hsl(${COR_NIVEL[nivel].hsl} / ${alpha})`;

export interface Grafo {
  down: Record<string, string[]>;
  up: Record<string, string[]>;
  /** [origem, destino, éLigaçãoDeNível] */
  lista: [string, string, boolean][];
}

export function construirGrafo(publico: TdM["id"]): Grafo {
  const t = TDM[publico];
  const L = LIGACOES[publico];
  const down: Record<string, string[]> = {};
  const up: Record<string, string[]> = {};
  const lista: Grafo["lista"] = [];
  const add = (a: string, b: string, nivel = false) => {
    (down[a] ??= []).push(b);
    (up[b] ??= []).push(a);
    lista.push([a, b, nivel]);
  };
  t.inputs.forEach((_, i) => add(`n:${i}`, "h:g", true));
  t.atividades.forEach((_, i) => add("h:g", `a:${i}`, true));
  t.atividades.forEach((_, i) => L.atividadeOutputs[i].forEach((o) => add(`a:${i}`, `o:${o}`)));
  L.outputOutcomes.forEach(([outs, ocs]) => outs.forEach((o) => ocs.forEach((c) => add(`o:${o}`, `c:${c}`))));
  Object.entries(L.outcomeImpactos).forEach(([c, ims]) => ims.forEach((m) => add(`c:${c}`, `i:${m}`)));
  return { down, up, lista };
}

export function alcance(mapa: Record<string, string[]>, k: string): Set<string> {
  const vistos = new Set<string>();
  const fila = [k];
  while (fila.length) {
    const x = fila.shift()!;
    for (const y of mapa[x] ?? []) {
      if (!vistos.has(y)) {
        vistos.add(y);
        fila.push(y);
      }
    }
  }
  return vistos;
}

/** Todos os elementos ligados a `k` (antes e depois na cadeia), incluindo `k`. */
export function cadeiaDe(publico: TdM["id"], grafo: Grafo, k: string): Set<string> {
  const t = TDM[publico];
  const p = k.charAt(0);
  let set: Set<string>;
  if (p === "n" || p === "h") {
    // Um recurso ou uma condição sustenta todas as atividades: mostra só esse primeiro passo.
    set = new Set(["h:g", k, ...t.atividades.map((_, i) => `a:${i}`)]);
  } else {
    set = new Set([k, ...alcance(grafo.down, k), ...alcance(grafo.up, k)]);
  }
  if (set.has("h:g")) t.hipoteses.forEach((_, i) => set.add(`h:${i}`));
  return set;
}

export function chaveDe(nivel: Nivel, item: string | { id: string }, indice: number): string {
  const p = (Object.keys(PREFIXO_NIVEL) as Prefixo[]).find((x) => PREFIXO_NIVEL[x] === nivel)!;
  if (p === "n" || p === "h" || p === "a") return `${p}:${indice}`;
  return `${p}:${typeof item === "string" ? item : item.id}`;
}

export const semNegrito = (x: string) => x.split("**").join("");
export const tituloCurto = (x: string) => semNegrito(x).split("\n")[0].replace(/:$/, "");
export const nucleo = (texto: string, sujeito: string) => texto.replace(`${sujeito} `, "");

/** Texto (com marcas ** de negrito) de um elemento. `completo` devolve o enunciado inteiro. */
export function textoDe(publico: TdM["id"], k: string, completo = false): string {
  const t = TDM[publico];
  const p = k.charAt(0) as Prefixo;
  const id = k.slice(2);
  if (p === "n") return completo ? t.inputs[+id] : tituloCurto(t.inputs[+id]);
  if (p === "h") return t.hipoteses[+id];
  if (p === "a") return t.atividades[+id];
  if (p === "o") return id;
  const el = t[PREFIXO_NIVEL[p] as "outcomes" | "impactos"].find((x) => x.id === id);
  if (!el) return "";
  return completo ? el.texto : nucleo(el.texto, t.sujeito);
}

export function dimensaoDe(publico: TdM["id"], k: string): string {
  const t = TDM[publico];
  const p = k.charAt(0);
  if (p !== "c" && p !== "i") return "";
  const nivel = p === "c" ? "outcomes" : "impactos";
  const el = t[nivel].find((x) => x.id === k.slice(2));
  return el ? labelDimensao(t, nivel, el.dimensao) : "";
}

export function labelDimensao(t: TdM, nivel: "outcomes" | "impactos", d: DimensaoId): string {
  return nivel === "impactos" && d === "comportamental" ? t.dimensaoComportamentalImpactos : LABEL_DIMENSAO[d];
}

export interface BlocoLeitura {
  label: string;
  chaves: string[];
  destaque?: boolean;
}

/** Proposta de leitura de um elemento: o que vem antes, o elemento e o que vem a seguir. */
export function propostaDeLeitura(publico: TdM["id"], grafo: Grafo, k: string): BlocoLeitura[] {
  const t = TDM[publico];
  const suj = t.sujeito.charAt(0).toLowerCase() + t.sujeito.slice(1);
  const p = k.charAt(0) as Prefixo;
  const antes = (grafo.up[k] ?? []).filter((x) => !x.startsWith("h"));
  const depois = (grafo.down[k] ?? []).filter((x) => !x.startsWith("h"));
  const atividades = t.atividades.map((_, i) => `a:${i}`);
  switch (p) {
    case "n":
      return [
        { label: "Se dispomos de", chaves: [k], destaque: true },
        { label: "e se se verificarem as hipóteses, então realizamos", chaves: atividades },
      ];
    case "h":
      return [
        { label: "Se se verificar", chaves: [k], destaque: true },
        { label: "então é possível realizar", chaves: atividades },
      ];
    case "a":
      return [
        { label: "Com os inputs, e se se verificarem as hipóteses, realizamos", chaves: [k], destaque: true },
        { label: "que gera", chaves: depois },
      ];
    case "o":
      return [
        { label: "Se realizamos", chaves: antes },
        { label: "então geramos", chaves: [k], destaque: true },
        { label: `que leva a que ${suj}…`, chaves: depois },
      ];
    case "c":
      return [
        { label: "Se geramos", chaves: antes },
        { label: `então ${suj}…`, chaves: [k], destaque: true },
        { label: `o que contribui para que ${suj}…`, chaves: depois },
      ];
    default:
      return [
        { label: `Se ${suj}…`, chaves: antes },
        { label: `então, a longo prazo, ${suj}…`, chaves: [k], destaque: true },
      ];
  }
}

/** Resumo das ligações de um elemento selecionado, por nível. */
export function resumoLigacoes(publico: TdM["id"], cadeia: Set<string>, k: string) {
  const t = TDM[publico];
  const p = k.charAt(0) as Prefixo;
  const ordem: Prefixo[] = ["n", "h", "a", "o", "c", "i"];
  const ip = ordem.indexOf(p);
  const conta: Record<Prefixo, number> = { n: 0, h: 0, a: 0, o: 0, c: 0, i: 0 };
  cadeia.forEach((x) => {
    if (x !== k && x !== "h:g") conta[x.charAt(0) as Prefixo]++;
  });
  const rot: Record<Prefixo, [string, string, "o" | "a"]> = {
    n: ["input", "inputs", "o"],
    h: ["hipótese", "hipóteses", "a"],
    a: ["atividade", "atividades", "a"],
    o: ["output", "outputs", "o"],
    c: ["outcome", "outcomes", "o"],
    i: ["impacto", "impactos", "o"],
  };
  const verbo = (q: Prefixo) => {
    if (q === "n") return "assenta em";
    if (q === "h") return ip < 1 ? "passa por" : "depende de";
    if (q === "a") return ip < 2 ? "sustenta" : "vem de";
    if (q === "o") return ip < 3 ? "gera" : "através de";
    if (q === "c") return ip < 4 ? "leva a" : "cresce a partir de";
    return "contribui para";
  };
  return ordem
    .filter((q) => q !== p && conta[q] > 0)
    .map((q) => {
      const total = t[PREFIXO_NIVEL[q]].length;
      const n = conta[q];
      const [sing, plur, gen] = rot[q];
      const qtd = n === total && total > 1 ? `tod${gen}s ${gen}s ${plur}` : `${n} ${n === 1 ? sing : plur}`;
      return { nivel: PREFIXO_NIVEL[q], texto: `${verbo(q)} ${qtd}` };
    });
}

/** Divide um texto com marcas ** em segmentos normais e a negrito. */
export function segmentos(texto: string): { t: string; b: boolean }[] {
  return texto
    .split("**")
    .map((t, i) => ({ t, b: i % 2 === 1 }))
    .filter((s) => s.t);
}
