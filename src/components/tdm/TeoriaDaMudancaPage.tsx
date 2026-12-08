import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactElement } from "react";
import { ChevronDown, ChevronLeft, ChevronUp, CircleHelp, FoldVertical, UnfoldVertical } from "lucide-react";
import { PageHeader } from "@/components/shell/PageHeader";
import { DIMENSOES_IMPACTOS, DIMENSOES_OUTCOMES, TDM, type DimensaoId, type Nivel, type TdM } from "@/data/teoria-da-mudanca";
import {
  ORDEM_NIVEIS,
  PREFIXO_NIVEL,
  cadeiaDe,
  chaveDe,
  construirGrafo,
  dimensaoDe,
  labelDimensao,
  nucleo,
  propostaDeLeitura,
  resumoLigacoes,
  textoDe,
  tituloCurto,
  type Prefixo,
} from "@/lib/teoria-da-mudanca";
import { TextoTdm } from "@/components/tdm/TdmPartes";
import { GuiaLeitura } from "@/components/tdm/GuiaLeitura";
import { VISUAL_NIVEL, seta } from "@/components/tdm/visual";
import { cn } from "@/lib/utils";

type Publico = TdM["id"];
type Pos = { l: number; r: number; y: number; t: number };
type Colunas = "atividades" | "outputs" | "outcomes" | "impactos";

const GRAFOS = { educadores: construirGrafo("educadores"), estudantes: construirGrafo("estudantes") };
const COLUNAS: { nivel: Colunas; peso: string }[] = [
  { nivel: "atividades", peso: "0.95fr" },
  { nivel: "outputs", peso: "0.75fr" },
  { nivel: "outcomes", peso: "1.3fr" },
  { nivel: "impactos", peso: "1.25fr" },
];
const DIMS: Record<"outcomes" | "impactos", DimensaoId[]> = {
  outcomes: DIMENSOES_OUTCOMES.map((d) => d.id),
  impactos: DIMENSOES_IMPACTOS,
};
const ABERTO_INICIAL: Record<Nivel, boolean> = {
  inputs: false,
  hipoteses: false,
  atividades: true,
  outputs: true,
  outcomes: true,
  impactos: true,
};

function Ponto({ nivel, invertido, className }: { nivel: Nivel; invertido?: boolean; className?: string }) {
  const v = VISUAL_NIVEL[nivel];
  return (
    <span
      aria-hidden="true"
      className={cn("mt-[6px] h-2 w-2 shrink-0 rounded-full", className)}
      style={invertido ? { background: v.fg } : nivel === "hipoteses" ? { border: `1.5px dashed ${v.linha}` } : { background: v.bg }}
    />
  );
}

export function TeoriaDaMudancaPage() {
  const [publico, setPublico] = useState<Publico>("educadores");
  const [sel, setSel] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [caixaPorToque, setCaixaPorToque] = useState(false);
  const [aberto, setAberto] = useState(ABERTO_INICIAL);
  const [fechado, setFechado] = useState<Record<string, boolean>>({});
  const [guia, setGuia] = useState(false);
  const toque = useRef(false);

  const tdm = TDM[publico];
  const grafo = GRAFOS[publico];
  const ativo = hover ?? sel;
  const cadeia = useMemo(() => (ativo ? cadeiaDe(publico, grafo, ativo) : null), [ativo, publico, grafo]);
  const cadeiaSel = useMemo(() => (sel ? cadeiaDe(publico, grafo, sel) : null), [sel, publico, grafo]);

  const alternarFase = (n: Nivel) => setAberto((a) => ({ ...a, [n]: !a[n] }));
  const alternarGrupo = (g: string) => setFechado((f) => ({ ...f, [g]: !f[g] }));
  const algumAberto =
    aberto.inputs ||
    aberto.hipoteses ||
    DIMS.outcomes.some((d) => !fechado[`outcomes:${d}`]) ||
    DIMS.impactos.some((d) => !fechado[`impactos:${d}`]);
  const alternarTudo = () => {
    if (algumAberto) {
      const f: Record<string, boolean> = {};
      (["outcomes", "impactos"] as const).forEach((n) => DIMS[n].forEach((d) => (f[`${n}:${d}`] = true)));
      setFechado(f);
      setAberto((a) => ({ ...a, inputs: false, hipoteses: false }));
    } else {
      setFechado({});
      setAberto((a) => ({ ...a, inputs: true, hipoteses: true }));
    }
  };
  const mudarPublico = (p: Publico) => {
    setPublico(p);
    setSel(null);
    setHover(null);
  };
  const limpar = () => {
    setSel(null);
    setHover(null);
  };

  /* ---------- um elemento ---------- */
  const item = (nivel: Nivel, e: string | { id: string; texto: string }, i: number) => {
    const k = chaveDe(nivel, e, i);
    const v = VISUAL_NIVEL[nivel];
    const texto = nivel === "inputs" ? tituloCurto(e as string) : typeof e === "string" ? e : nucleo(e.texto, tdm.sujeito);
    const ativoAqui = k === sel || k === hover;
    const ligado = !ativoAqui && cadeia?.has(k);
    const apagado = !!cadeia && !ativoAqui && !ligado;
    return (
      <button
        key={k}
        type="button"
        data-k={k}
        aria-pressed={sel === k}
        onPointerDown={(ev) => {
          toque.current = ev.pointerType === "touch";
        }}
        onClick={() => {
          setCaixaPorToque(toque.current);
          setSel((s) => (s === k ? null : k));
        }}
        onMouseEnter={() => setHover(k)}
        onMouseLeave={() => setHover((h) => (h === k ? null : h))}
        onFocus={() => setHover(k)}
        onBlur={() => setHover((h) => (h === k ? null : h))}
        style={ativoAqui ? { background: v.bg, color: v.fg } : ligado ? { background: v.tint } : undefined}
        className={cn(
          "flex w-full items-start gap-2.5 rounded-lg px-2 py-[7px] text-left text-[13px] leading-[1.42] text-foreground transition-[opacity,background-color] duration-150",
          !ativoAqui && !ligado && "hover:bg-card",
          apagado && "opacity-30 hover:opacity-60",
        )}
      >
        <Ponto nivel={nivel} invertido={ativoAqui} />
        <TextoTdm texto={texto} className="min-w-0 flex-1" />
      </button>
    );
  };

  /* ---------- medição ---------- */
  const raizRef = useRef<HTMLDivElement>(null);
  const mapaRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ mapa: Record<string, Pos>; raiz: Record<string, Pos>; w: number }>({ mapa: {}, raiz: {}, w: 0 });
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
      const k = el.dataset.k;
      if (!k) return;
      const q = el.getBoundingClientRect();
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

  /* ---------- linhas (juntam-se nas fases e grupos recolhidos) ---------- */
  const linhas = useMemo(() => {
    const ancoraDe = (k: string) => {
      const nivel = PREFIXO_NIVEL[k.charAt(0) as Prefixo];
      if (!aberto[nivel]) return `col:${nivel}`;
      if (nivel === "outcomes" || nivel === "impactos") {
        const el = tdm[nivel].find((x) => x.id === k.slice(2));
        if (el && fechado[`${nivel}:${el.dimensao}`]) return `g:${nivel}:${el.dimensao}`;
      }
      return k;
    };
    const agreg = new Map<string, { A: string; B: string; n: number; on: boolean; de: Nivel }>();
    grafo.lista.forEach(([a, b, nivel]) => {
      if (nivel) return;
      const A = ancoraDe(a);
      const B = ancoraDe(b);
      const id = `${A}|${B}`;
      const g = agreg.get(id) ?? { A, B, n: 0, on: false, de: PREFIXO_NIVEL[a.charAt(0) as Prefixo] };
      g.n++;
      if (cadeia?.has(a) && cadeia?.has(b)) g.on = true;
      agreg.set(id, g);
    });
    const fundo: ReactElement[] = [];
    const frente: ReactElement[] = [];
    agreg.forEach((g, id) => {
      const P = pos.mapa[g.A];
      const Q = pos.mapa[g.B];
      if (!P || !Q) return;
      const dx = Math.max(20, (Q.l - P.r) * 0.5);
      const d = `M${P.r} ${P.y} C${P.r + dx} ${P.y} ${Q.l - dx} ${Q.y} ${Q.l} ${Q.y}`;
      const grosso = Math.min(g.n, 10);
      if (g.on) {
        frente.push(<path key={id} d={d} fill="none" stroke={VISUAL_NIVEL[g.de].linha} strokeWidth={1.6 + grosso * 0.35} strokeOpacity={0.9} strokeLinecap="round" />);
      } else {
        fundo.push(<path key={id} d={d} fill="none" stroke="#94A3B8" strokeWidth={1 + grosso * 0.22} strokeOpacity={cadeia ? 0.05 : 0.2} strokeLinecap="round" />);
      }
    });
    return [...fundo, ...frente];
  }, [grafo, pos, cadeia, aberto, fechado, tdm]);

  /* ---------- caixa «Proposta de leitura» (não para inputs e hipóteses) ---------- */
  const candidato = hover ?? (caixaPorToque ? sel : null);
  const alvoCaixa = candidato && !/^[nh]:/.test(candidato) ? candidato : null;
  const caixa = useMemo(() => {
    if (!alvoCaixa) return null;
    const P = pos.raiz[alvoCaixa];
    if (!P) return null;
    const largura = 340;
    const x = P.r + 16 + largura <= pos.w - 16 ? P.r + 16 : Math.max(16, P.l - 16 - largura);
    return { blocos: propostaDeLeitura(publico, grafo, alvoCaixa), x, y: Math.max(8, P.t - 10), largura };
  }, [alvoCaixa, pos, publico, grafo]);

  const cols = COLUNAS.map((c) => (aberto[c.nivel] ? `minmax(0, ${c.peso})` : "52px")).join(" ");

  return (
    <div ref={raizRef} className="tdm-page relative mx-auto w-full min-w-0 max-w-[1520px] space-y-6">
      {/* Cabeçalho */}
      <div className="relative">
        <PageHeader
          eyebrow="Cultura Ubuntu"
          title={
            <span className="inline-flex flex-wrap items-center gap-3">
              Teoria da Mudança
              <button
                type="button"
                onMouseEnter={() => setGuia(true)}
                onFocus={() => setGuia(true)}
                onClick={() => setGuia((g) => !g)}
                aria-expanded={guia}
                aria-controls="tdm-guia"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border bg-card px-3 text-[13px] font-semibold text-secondary hover:border-primary/40"
              >
                <CircleHelp className="h-4 w-4 text-primary" />
                Como ler
              </button>
            </span>
          }
          actions={
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={alternarTudo}
                className="inline-flex min-h-9 items-center gap-1.5 text-[13px] font-semibold text-secondary hover:text-primary"
              >
                {algumAberto ? <FoldVertical className="h-4 w-4" /> : <UnfoldVertical className="h-4 w-4" />}
                {algumAberto ? "Recolher grupos" : "Abrir grupos"}
              </button>
              <div role="group" aria-label="Público" className="flex gap-1 rounded-xl bg-muted p-1">
                {(
                  [
                    ["educadores", "Educadores/as"],
                    ["estudantes", "Estudantes"],
                  ] as [Publico, string][]
                ).map(([p, label]) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={publico === p}
                    onClick={() => mudarPublico(p)}
                    className={cn(
                      "min-h-9 rounded-lg px-4 text-[13.5px] font-semibold transition-colors",
                      publico === p ? "bg-card text-secondary shadow-sm" : "text-muted-foreground hover:text-secondary",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          }
        />
        {guia && <GuiaLeitura onClose={() => setGuia(false)} />}
      </div>

      {/* Faixa das fases */}
      <nav aria-label="Fases da Teoria da Mudança" className="min-w-0 overflow-x-auto">
        <div className="grid min-w-[880px] grid-cols-6">
          {ORDEM_NIVEIS.map((n, i) => {
            const v = VISUAL_NIVEL[n];
            const on = aberto[n];
            return (
              <button
                key={n}
                type="button"
                aria-expanded={on}
                onClick={() => alternarFase(n)}
                className="-mr-2 flex min-h-16 items-center gap-2.5 text-left transition-[filter,background-color,color] duration-200 hover:brightness-105"
                style={{
                  clipPath: seta(i === 0),
                  paddingLeft: i === 0 ? 18 : 30,
                  paddingRight: i === ORDEM_NIVEIS.length - 1 ? 26 : 30,
                  background: on ? v.bg : "#E2E8F0",
                  color: on ? v.fg : "#64748B",
                }}
              >
                <span className="text-2xl font-extrabold leading-none opacity-50">{v.num}</span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[12.5px] font-bold tracking-[0.08em]">{v.label}</span>
                  <span className="text-xs font-medium opacity-85">{on ? `${tdm[n].length} elementos` : "recolhida"}</span>
                </span>
                {on ? <ChevronUp className="ml-auto h-4 w-4 shrink-0" /> : <ChevronDown className="ml-auto h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Barra de leitura */}
      <section aria-live="polite" className="flex min-h-16 flex-col justify-center border-b pb-4">
        {sel && cadeiaSel ? (
          <div className="flex flex-wrap items-end gap-x-10 gap-y-2">
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-1">
              <span
                className="text-[11.5px] font-bold tracking-[0.1em]"
                style={{ color: VISUAL_NIVEL[PREFIXO_NIVEL[sel.charAt(0) as Prefixo]].texto }}
              >
                {VISUAL_NIVEL[PREFIXO_NIVEL[sel.charAt(0) as Prefixo]].label}
                {dimensaoDe(publico, sel) && ` · ${dimensaoDe(publico, sel)}`}
              </span>
              <p className="whitespace-pre-line text-[17px] font-medium leading-snug text-secondary">
                <TextoTdm texto={textoDe(publico, sel, true)} />
              </p>
            </div>
            <div className="flex flex-[1_1_360px] flex-wrap items-center gap-x-4 gap-y-1">
              {resumoLigacoes(publico, cadeiaSel, sel).map((r) => (
                <span key={r.nivel} className="inline-flex items-center gap-1.5 text-[13px] text-secondary">
                  <Ponto nivel={r.nivel} className="mt-0" />
                  {r.texto}
                </span>
              ))}
              <button
                type="button"
                onClick={limpar}
                className="min-h-8 text-[13px] font-semibold text-primary underline underline-offset-[3px]"
              >
                Limpar
              </button>
            </div>
          </div>
        ) : (
          <p className="text-[15px] text-muted-foreground">Passa o rato sobre um elemento para ler a cadeia. Toca para o fixar.</p>
        )}
      </section>

      {/* Inputs e hipóteses */}
      <section className="flex flex-col gap-1">
        {(["inputs", "hipoteses"] as const).map((n) => {
          const v = VISUAL_NIVEL[n];
          const on = aberto[n];
          const ligado = !!cadeia && !on && cadeia.has(n === "inputs" ? "n:0" : "h:0");
          return (
            <div key={n} className="flex flex-col">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => alternarFase(n)}
                className="flex w-full items-center gap-3 px-0.5 py-2 text-left text-secondary hover:text-primary"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    ...(n === "hipoteses" ? { border: `2px dashed ${v.linha}` } : { background: v.bg }),
                    ...(ligado ? { boxShadow: `0 0 0 3px ${v.tint}` } : {}),
                  }}
                />
                <span className="shrink-0 text-[12.5px] font-bold tracking-[0.08em]">{v.label}</span>
                <span className="shrink-0 text-[12.5px] text-muted-foreground">{tdm[n].length}</span>
                <span className="min-w-0 flex-1 truncate text-[12.5px] text-slate-400">
                  {on ? "" : tdm[n].map((x) => tituloCurto(x)).join(" · ")}
                </span>
                {on ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
              </button>
              {on && (
                <div
                  className={cn(
                    "grid gap-x-3 gap-y-0.5 pb-2.5 pl-3.5",
                    n === "inputs"
                      ? "grid-cols-[repeat(auto-fill,minmax(min(220px,100%),1fr))]"
                      : "grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]",
                  )}
                >
                  {tdm[n].map((e, i) => item(n, e, i))}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Mapa */}
      <section className="min-w-0 overflow-x-auto pb-1">
        <div ref={mapaRef} className="relative min-w-[1100px]">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            {linhas}
          </svg>
          <div className="relative grid items-start gap-x-16" style={{ gridTemplateColumns: cols }}>
            {COLUNAS.map(({ nivel }) => {
              const v = VISUAL_NIVEL[nivel];
              if (!aberto[nivel]) {
                return (
                  <button
                    key={nivel}
                    type="button"
                    onClick={() => alternarFase(nivel)}
                    aria-label={`Abrir ${v.label}`}
                    className="flex h-full min-h-[360px] w-full flex-col items-center gap-3 self-stretch rounded-b-[10px] bg-secondary/[0.035] py-3.5 text-secondary hover:text-primary"
                    style={{ borderTop: `3px solid ${v.bg}` }}
                  >
                    <span data-k={`col:${nivel}`} className="h-2.5 w-2.5 rounded-full" style={{ background: v.bg }} />
                    <span className="rotate-180 text-[12.5px] font-bold tracking-[0.12em] [writing-mode:vertical-rl]">{v.label}</span>
                    <span className="text-xs text-muted-foreground">{tdm[nivel].length}</span>
                  </button>
                );
              }
              return (
                <div key={nivel} className="flex min-w-0 flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => alternarFase(nivel)}
                    aria-expanded
                    className="mb-0.5 flex w-full items-baseline gap-2 px-2 pb-3 pt-2.5 text-left text-secondary hover:text-primary"
                    style={{ borderTop: `3px solid ${v.bg}` }}
                  >
                    <span className="text-[12.5px] font-bold tracking-[0.08em]">{v.label}</span>
                    <span className="text-xs text-muted-foreground">{tdm[nivel].length}</span>
                    <ChevronLeft className="ml-auto h-4 w-4 self-center" />
                  </button>
                  {nivel === "outcomes" || nivel === "impactos"
                    ? DIMS[nivel].map((d) => {
                        const gk = `${nivel}:${d}`;
                        const abertoG = !fechado[gk];
                        const lista = tdm[nivel].filter((e) => e.dimensao === d);
                        const ligados = cadeia ? lista.filter((e) => cadeia.has(`${nivel === "outcomes" ? "c" : "i"}:${e.id}`)).length : 0;
                        const realce = !abertoG && ligados > 0;
                        return (
                          <div key={d} className="flex flex-col gap-0.5">
                            <button
                              type="button"
                              data-k={`g:${gk}`}
                              aria-expanded={abertoG}
                              onClick={() => alternarGrupo(gk)}
                              className={cn(
                                "flex w-full items-center gap-2 px-2 pb-1 pt-3.5 text-left text-[11px] font-semibold uppercase tracking-[0.05em] hover:text-primary",
                                abertoG ? "text-muted-foreground" : "text-secondary",
                                cadeia && !realce && !abertoG && "opacity-40",
                              )}
                            >
                              <span className="min-w-0 flex-1">{labelDimensao(tdm, nivel, d).replace("DIMENSÃO ", "")}</span>
                              <span
                                className={cn("shrink-0 text-[11px] font-bold", realce ? "rounded-full px-2 py-px" : "text-slate-400")}
                                style={realce ? { background: v.bg, color: v.fg } : undefined}
                              >
                                {realce ? `${ligados} de ${lista.length}` : lista.length}
                              </span>
                              {abertoG ? <ChevronUp className="h-3.5 w-3.5 shrink-0" /> : <ChevronDown className="h-3.5 w-3.5 shrink-0" />}
                            </button>
                            {abertoG && lista.map((e, i) => item(nivel, e, i))}
                          </div>
                        );
                      })
                    : tdm[nivel].map((e, i) => item(nivel, e, i))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-400">As linhas entre elementos são uma proposta de leitura, a validar pela equipa do IPAV.</p>

      {/* Proposta de leitura */}
      {caixa && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-30 flex flex-col gap-3 rounded-2xl border bg-card px-5 py-4 shadow-[0_12px_32px_rgb(25_59_105/0.16)]"
          style={{ left: caixa.x, top: caixa.y, width: caixa.largura }}
        >
          <span className="text-[10.5px] font-bold tracking-[0.12em] text-muted-foreground">PROPOSTA DE LEITURA</span>
          {caixa.blocos.map((b, bi) => {
            const max = 4;
            const nivelBloco = b.chaves[0] ? PREFIXO_NIVEL[b.chaves[0].charAt(0) as Prefixo] : "atividades";
            return (
              <div
                key={bi}
                className={cn("flex flex-col gap-1.5", b.destaque && "-mx-3 rounded-[10px] px-3 py-2.5")}
                style={b.destaque ? { background: VISUAL_NIVEL[nivelBloco].tint } : undefined}
              >
                <span className="text-xs font-semibold text-muted-foreground">{b.label}</span>
                {b.chaves.slice(0, max).map((k) => (
                  <span
                    key={k}
                    className={cn("flex items-start gap-2.5 leading-snug text-secondary", b.destaque ? "text-[14.5px] font-semibold" : "text-[13px]")}
                  >
                    <Ponto nivel={PREFIXO_NIVEL[k.charAt(0) as Prefixo]} />
                    <TextoTdm texto={textoDe(publico, k)} className="min-w-0 flex-1" />
                  </span>
                ))}
                {b.chaves.length > max && (
                  <span className="pl-[18px] text-xs text-muted-foreground">
                    + {b.chaves.length - max} {b.chaves.length - max === 1 ? "outro" : "outros"}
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
