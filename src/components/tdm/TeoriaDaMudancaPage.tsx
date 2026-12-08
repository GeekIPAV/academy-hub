import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { ArrowDown, Waypoints, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { DIMENSOES_IMPACTOS, DIMENSOES_OUTCOMES, TDM, type Nivel, type TdM } from "@/data/teoria-da-mudanca";
import {
  ORDEM_NIVEIS,
  PREFIXO_NIVEL,
  cadeiaDe,
  chaveDe,
  construirGrafo,
  cor,
  dimensaoDe,
  labelDimensao,
  nucleo,
  propostaDeLeitura,
  resumoLigacoes,
  textoDe,
  tituloCurto,
  type Prefixo,
} from "@/lib/teoria-da-mudanca";
import { CabecalhoNivel, ItemTdm, Ponto, TextoTdm, type EstadoItem } from "@/components/tdm/TdmPartes";
import { ICONE_DIMENSAO } from "@/components/tdm/icones";

type Publico = TdM["id"];
type Pos = { l: number; r: number; y: number; t: number };

const GRAFOS = { educadores: construirGrafo("educadores"), estudantes: construirGrafo("estudantes") };
const tx = (pt: string, _en?: string) => pt;

export function TeoriaDaMudancaPage() {
  const [publico, setPublico] = useState<Publico>("educadores");
  const [sel, setSel] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [guia, setGuia] = useState<Nivel | null>(null);
  const [caixaPorToque, setCaixaPorToque] = useState(false);

  const tdm = TDM[publico];
  const grafo = GRAFOS[publico];

  const NIVEL_INFO: Record<Nivel, { label: string; pergunta: string; conector: string; oque: string }> = {
    inputs: {
      label: "INPUTS",
      pergunta: tx("Com o que contamos?", "What do we have?"),
      conector: tx("Se dispomos destes recursos…", "If we have these resources…"),
      oque: tx(
        "Os recursos de que o programa precisa para existir: pessoas, parceiros, conhecimento e reputação. Sustentam todas as atividades.",
        "The resources the programme needs to exist: people, partners, knowledge and reputation. They sustain every activity.",
      ),
    },
    hipoteses: {
      label: "HIPÓTESES",
      pergunta: tx("O que tem de se verificar?", "What must hold true?"),
      conector: tx("…e se estas condições se verificarem…", "…and if these conditions hold…"),
      oque: tx(
        "Condições externas que o programa não controla, mas sem as quais os recursos não se transformam em atividades.",
        "External conditions the programme does not control, but without which resources do not become activities.",
      ),
    },
    atividades: {
      label: "ATIVIDADES",
      pergunta: tx("O que fazemos?", "What do we do?"),
      conector: tx("…então realizamos estas atividades…", "…then we carry out these activities…"),
      oque: tx("O que o programa faz com os recursos.", "What the programme does with its resources."),
    },
    outputs: {
      label: "OUTPUTS",
      pergunta: tx("O que se pode contar?", "What can be counted?"),
      conector: tx("…que geram estes resultados diretos…", "…which produce these direct results…"),
      oque: tx(
        "Produtos imediatos e contáveis das atividades. Mostram que a atividade aconteceu, ainda não que algo mudou.",
        "Immediate, countable products of the activities. They show the activity happened, not yet that anything changed.",
      ),
    },
    outcomes: {
      label: "OUTCOMES",
      pergunta: tx("O que muda nas pessoas?", "What changes in people?"),
      conector: tx("…que levam a estas mudanças nas pessoas…", "…which lead to these changes in people…"),
      oque: tx(
        "Mudanças em quem participa, agrupadas por dimensão: do que sabem e sentem ao que fazem.",
        "Changes in participants, grouped by dimension: from what they know and feel to what they do.",
      ),
    },
    impactos: {
      label: "IMPACTOS",
      pergunta: tx("Que diferença fica?", "What difference remains?"),
      conector: tx("…e que contribuem para estes impactos.", "…and contribute to these impacts."),
      oque: tx(
        "Mudanças mais profundas e duradouras, para as quais o programa contribui ao longo do tempo.",
        "Deeper, lasting changes the programme contributes to over time.",
      ),
    },
  };

  // O rato manda nas linhas; o clique fixa a seleção.
  const ativo = hover ?? sel;
  const cadeia = useMemo(() => (ativo ? cadeiaDe(publico, grafo, ativo) : null), [ativo, publico, grafo]);
  const cadeiaSel = useMemo(() => (sel ? cadeiaDe(publico, grafo, sel) : null), [sel, publico, grafo]);

  const estadoDe = (k: string, nivel: Nivel): EstadoItem => {
    if (k === sel || k === hover) return "ativo";
    if (cadeia?.has(k)) return "ligado";
    if (cadeia || (guia && guia !== nivel)) return "apagado";
    return "normal";
  };

  const mudarPublico = (p: Publico) => {
    setPublico(p);
    setSel(null);
    setHover(null);
  };
  const limpar = () => {
    setSel(null);
    setHover(null);
    setGuia(null);
  };
  const alternarGuia = (n: Nivel) => {
    setGuia((g) => (g === n ? null : n));
    setSel(null);
    setHover(null);
  };
  const selecionar = (k: string, porToque: boolean) => {
    setGuia(null);
    setCaixaPorToque(porToque);
    setSel((s) => (s === k ? null : k));
  };

  const item = (nivel: Nivel, e: string | { id: string; texto: string }, i: number) => {
    const k = chaveDe(nivel, e, i);
    const texto =
      nivel === "inputs" ? tituloCurto(e as string) : typeof e === "string" ? e : nucleo(e.texto, tdm.sujeito);
    return (
      <ItemTdm
        key={k}
        chave={k}
        nivel={nivel}
        texto={texto}
        estado={estadoDe(k, nivel)}
        selecionado={sel === k}
        onEnter={() => setHover(k)}
        onLeave={() => setHover((h) => (h === k ? null : h))}
        onSelect={(t) => selecionar(k, t)}
      />
    );
  };

  /* ---------- medição para as linhas e a caixa de leitura ---------- */
  const raizRef = useRef<HTMLDivElement>(null);
  const mapaRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ mapa: Record<string, Pos>; raiz: Record<string, Pos>; w: number }>({
    mapa: {},
    raiz: {},
    w: 0,
  });
  const assinatura = useRef("");

  const medir = useCallback(() => {
    const raiz = raizRef.current;
    const mapa = mapaRef.current;
    if (!raiz || !mapa) return;
    const R = raiz.getBoundingClientRect();
    const M = mapa.getBoundingClientRect();
    const pm: Record<string, Pos> = {};
    const pr: Record<string, Pos> = {};
    raiz.querySelectorAll<HTMLElement>("[data-k]").forEach((el) => {
      const q = el.getBoundingClientRect();
      const k = el.dataset.k!;
      pm[k] = { l: q.left - M.left, r: q.right - M.left, y: q.top - M.top + q.height / 2, t: q.top - M.top };
      pr[k] = { l: q.left - R.left, r: q.right - R.left, y: q.top - R.top + q.height / 2, t: q.top - R.top };
    });
    const novo = { mapa: pm, raiz: pr, w: raiz.offsetWidth };
    const sig = JSON.stringify(novo);
    if (sig !== assinatura.current) {
      assinatura.current = sig;
      setPos(novo);
    }
  }, []);

  useLayoutEffect(() => {
    medir();
  });
  useEffect(() => {
    const ro = new ResizeObserver(() => medir());
    if (raizRef.current) ro.observe(raizRef.current);
    document.fonts?.ready.then(() => medir());
    return () => ro.disconnect();
  }, [medir]);

  /* ---------- linhas ---------- */
  const linhas = useMemo(() => {
    const fundo: ReactElement[] = [];
    const frente: ReactElement[] = [];
    grafo.lista.forEach(([a, b, nivel]) => {
      if (nivel) return; // inputs e hipóteses ligam-se a todas as atividades: indicado pela seta
      const A = pos.mapa[a];
      const B = pos.mapa[b];
      if (!A || !B) return;
      const dx = Math.max(20, (B.l - A.r) * 0.5);
      const d = `M${A.r} ${A.y} C${A.r + dx} ${A.y} ${B.l - dx} ${B.y} ${B.l} ${B.y}`;
      const nivelOrigem = PREFIXO_NIVEL[a.charAt(0) as Prefixo];
      const ligada = cadeia?.has(a) && cadeia?.has(b);
      if (ligada) {
        frente.push(<path key={a + b} d={d} fill="none" stroke={cor(nivelOrigem)} strokeWidth={1.8} strokeOpacity={0.9} />);
      } else {
        const realce = guia === nivelOrigem;
        fundo.push(
          <path
            key={a + b}
            d={d}
            fill="none"
            stroke={realce ? cor(nivelOrigem) : "hsl(var(--muted-foreground))"}
            strokeWidth={1}
            strokeOpacity={cadeia ? 0.05 : realce ? 0.5 : guia ? 0.06 : 0.16}
          />,
        );
      }
    });
    return [...fundo, ...frente];
  }, [grafo, pos, cadeia, guia]);

  /* ---------- caixa de leitura (rato, ou toque) ---------- */
  const alvoCaixa = hover ?? (caixaPorToque ? sel : null);
  const caixa = useMemo(() => {
    if (!alvoCaixa) return null;
    const P = pos.raiz[alvoCaixa];
    if (!P) return null;
    const largura = 340;
    const x = P.r + 16 + largura <= pos.w - 16 ? P.r + 16 : Math.max(16, P.l - 16 - largura);
    return { blocos: propostaDeLeitura(publico, grafo, alvoCaixa), x, y: Math.max(8, P.t - 10), largura };
  }, [alvoCaixa, pos, publico, grafo]);

  const colunas: { nivel: Nivel }[] = [
    { nivel: "atividades" },
    { nivel: "outputs" },
    { nivel: "outcomes" },
    { nivel: "impactos" },
  ];

  return (
    <div ref={raizRef} className="relative mx-auto min-w-0 max-w-[1520px] px-4 py-8 sm:px-6">
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="mb-2 flex items-center gap-3">
            <Waypoints className="h-6 w-6 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Escolas Ubuntu</span>
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {tx("Teoria da Mudança", "Theory of Change")}
          </h1>
        </div>
        <div role="group" aria-label={tx("Público", "Audience")} className="flex gap-1 rounded-lg bg-secondary p-1">
          {(
            [
              ["educadores", "Educadores/as"],
              ["estudantes", tx("Estudantes", "Students")],
            ] as [Publico, string][]
          ).map(([p, label]) => (
            <button
              key={p}
              type="button"
              aria-pressed={publico === p}
              onClick={() => mudarPublico(p)}
              className={cn(
                "min-h-10 rounded-md px-4 text-sm font-medium transition-colors duration-200",
                publico === p ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Barra de leitura */}
      <section aria-live="polite" className="mt-8 flex min-h-[150px] flex-col justify-center border-y border-border py-6">
        {sel ? (
          <div className="flex flex-wrap items-end gap-x-12 gap-y-4">
            <div className="min-w-0 flex-[1_1_560px]">
              <span className="text-label">
                {NIVEL_INFO[PREFIXO_NIVEL[sel.charAt(0) as Prefixo]].label}
                {dimensaoDe(publico, sel) && ` · ${dimensaoDe(publico, sel)}`}
              </span>
              <p className="mt-1.5 whitespace-pre-line font-display text-xl leading-snug text-foreground sm:text-2xl">
                <TextoTdm texto={textoDe(publico, sel, true)} />
              </p>
            </div>
            <div className="flex flex-[1_1_360px] flex-wrap items-center gap-x-5 gap-y-2">
              {cadeiaSel &&
                resumoLigacoes(publico, cadeiaSel, sel).map((r) => (
                  <span key={r.nivel} className="inline-flex items-center gap-2 text-sm text-foreground">
                    <Ponto nivel={r.nivel} className="mt-0" />
                    {r.texto}
                  </span>
                ))}
              <button type="button" onClick={limpar} className="link-underline text-sm font-medium text-primary">
                {tx("Limpar", "Clear")}
              </button>
            </div>
          </div>
        ) : guia ? (
          <div className="flex flex-wrap items-end gap-x-12 gap-y-4">
            <div className="min-w-0 flex-[1_1_560px]">
              <span className="text-label">
                {ORDEM_NIVEIS.indexOf(guia) + 1} {tx("de", "of")} 6 · {NIVEL_INFO[guia].label}
              </span>
              <p className="mt-1.5 font-display text-2xl leading-snug text-foreground">{NIVEL_INFO[guia].conector}</p>
              <p className="mt-1 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">{NIVEL_INFO[guia].oque}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={guia === ORDEM_NIVEIS[0]}
                onClick={() => setGuia(ORDEM_NIVEIS[ORDEM_NIVEIS.indexOf(guia) - 1])}
                className="min-h-10 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
              >
                ← {tx("Anterior", "Previous")}
              </button>
              <button
                type="button"
                disabled={guia === ORDEM_NIVEIS[ORDEM_NIVEIS.length - 1]}
                onClick={() => setGuia(ORDEM_NIVEIS[ORDEM_NIVEIS.indexOf(guia) + 1])}
                className="min-h-10 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
              >
                {tx("Seguinte", "Next")} →
              </button>
              <button
                type="button"
                onClick={limpar}
                aria-label={tx("Fechar leitura guiada", "Close guided reading")}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-baseline gap-x-12 gap-y-3">
            <p className="flex-[1_1_480px] font-display text-2xl leading-snug text-foreground">
              {tx("Passa o rato para ler a cadeia. Toca para fixar.", "Hover to read the chain. Click to pin it.")}
            </p>
            <p className="flex-[1_1_420px] text-[15px] leading-relaxed text-muted-foreground">
              {tx(
                "Lê-se de cima para baixo e da esquerda para a direita. Toca no título de um nível para uma leitura guiada.",
                "Read from top to bottom and left to right. Click a level's title for a guided reading.",
              )}
            </p>
          </div>
        )}
      </section>

      {/* Topo: inputs e hipóteses */}
      <section className="mt-6 flex flex-col gap-5">
        {(["inputs", "hipoteses"] as const).map((nivel) => (
          <div key={nivel} className="flex flex-wrap items-start gap-x-8 gap-y-3">
            <CabecalhoNivel
              nivel={nivel}
              label={NIVEL_INFO[nivel].label}
              total={tdm[nivel].length}
              pergunta={NIVEL_INFO[nivel].pergunta}
              foco={guia === nivel}
              apagado={!!guia && guia !== nivel}
              onClick={() => alternarGuia(nivel)}
              className="w-[220px] shrink-0"
            />
            <div
              className={cn(
                "grid min-w-0 flex-[999_1_640px] gap-x-4 gap-y-1.5",
                nivel === "inputs"
                  ? "grid-cols-[repeat(auto-fill,minmax(min(210px,100%),1fr))]"
                  : "grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))]",
              )}
            >
              {tdm[nivel].map((e, i) => item(nivel, e, i))}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-3 pl-1 text-sm text-muted-foreground">
          <ArrowDown className="h-5 w-5 text-foreground" />
          {guia === "inputs" || guia === "hipoteses"
            ? tx("Sustentam todas as atividades abaixo.", "They sustain every activity below.")
            : tx("…então realizamos estas atividades.", "…then we carry out these activities.")}
        </div>
      </section>

      {/* Mapa */}
      <section className="mt-4 overflow-x-auto pb-2">
        <div ref={mapaRef} className="relative min-w-[1100px]">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            {linhas}
          </svg>
          <div className="relative grid grid-cols-[0.95fr_0.75fr_1.3fr_1.25fr] gap-x-[72px]">
            {/* esferas */}
            {[
              { label: tx("Esfera de controlo · o que depende do programa", "Sphere of control · what the programme controls"), span: "col-span-2" },
              { label: tx("Esfera de influência", "Sphere of influence"), span: "" },
              { label: tx("Esfera de interesse", "Sphere of interest"), span: "" },
            ].map((e) => (
              <div key={e.label} className={cn("flex items-center gap-3 pb-3.5", e.span)}>
                <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">{e.label}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>
            ))}
            {/* cabeçalhos */}
            {colunas.map(({ nivel }) => (
              <CabecalhoNivel
                key={nivel}
                nivel={nivel}
                label={NIVEL_INFO[nivel].label}
                total={tdm[nivel].length}
                pergunta={NIVEL_INFO[nivel].pergunta}
                foco={guia === nivel}
                apagado={!!guia && guia !== nivel}
                onClick={() => alternarGuia(nivel)}
                className="mb-2"
              />
            ))}
            {/* corpos */}
            {colunas.map(({ nivel }) => (
              <div key={nivel} className={cn("flex flex-col gap-2", (nivel === "atividades" || nivel === "outputs") && "pt-6")}>
                {nivel === "outcomes" || nivel === "impactos" ? (
                  <>
                    <span className="px-2.5 text-xs text-muted-foreground">{tdm.sujeito}…</span>
                    {(nivel === "outcomes" ? DIMENSOES_OUTCOMES.map((d) => d.id) : DIMENSOES_IMPACTOS).map((d) => {
                      const Icone = ICONE_DIMENSAO[d];
                      const lista = tdm[nivel].filter((e) => e.dimensao === d);
                      return (
                        <div key={d} className="flex flex-col gap-2">
                          <span className="flex items-center gap-1.5 px-2.5 pt-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                            <Icone className="h-3.5 w-3.5" />
                            {labelDimensao(tdm, nivel, d)}
                          </span>
                          {lista.map((e, i) => item(nivel, e, i))}
                        </div>
                      );
                    })}
                  </>
                ) : (
                  tdm[nivel].map((e, i) => item(nivel, e, i))
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="mt-10 max-w-4xl text-[13px] leading-relaxed text-muted-foreground">
        {tx(
          "As setas da Teoria da Mudança ligam níveis inteiros. As linhas entre elementos são uma proposta de leitura, a validar pela equipa do IPAV. O tracejado assinala as hipóteses: condições externas ao programa.",
          "The Theory of Change arrows connect whole levels. Lines between elements are a proposed reading, pending validation by the IPAV team. Dashes mark the hypotheses: conditions external to the programme.",
        )}
      </p>

      {/* Caixa: proposta de leitura */}
      {caixa && (
        <div
          role="tooltip"
          className="surface-elevated pointer-events-none absolute z-30 flex flex-col gap-3 rounded-xl border border-border px-5 py-4"
          style={{ left: caixa.x, top: caixa.y, width: caixa.largura }}
        >
          <span className="text-label">{tx("Proposta de leitura", "Proposed reading")}</span>
          {caixa.blocos.map((b, bi) => {
            const max = 4;
            const nivelBloco = b.chaves[0] ? PREFIXO_NIVEL[b.chaves[0].charAt(0) as Prefixo] : "atividades";
            return (
              <div
                key={bi}
                className={cn("flex flex-col gap-1.5", b.destaque && "-mx-3 rounded-lg px-3 py-2.5")}
                style={b.destaque ? { background: cor(nivelBloco, 0.12) } : undefined}
              >
                <span className="text-xs font-medium text-muted-foreground">{b.label}</span>
                {b.chaves.slice(0, max).map((k) => (
                  <span
                    key={k}
                    className={cn("flex items-start gap-2.5 leading-snug text-foreground", b.destaque ? "text-[15px] font-medium" : "text-[13px]")}
                  >
                    <Ponto nivel={PREFIXO_NIVEL[k.charAt(0) as Prefixo]} />
                    <TextoTdm texto={textoDe(publico, k)} className="min-w-0 flex-1" />
                  </span>
                ))}
                {b.chaves.length > max && (
                  <span className="pl-[18px] text-xs text-muted-foreground">
                    + {b.chaves.length - max} {b.chaves.length - max === 1 ? tx("outro", "more") : tx("outros", "more")}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
