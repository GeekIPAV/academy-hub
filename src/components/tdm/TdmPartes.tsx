import { useRef, type CSSProperties, type ReactNode } from "react";
import type { Nivel } from "@/data/teoria-da-mudanca";
import { COR_NIVEL, cor, segmentos } from "@/lib/teoria-da-mudanca";
import { cn } from "@/lib/utils";

/** Texto da TdM com os destaques a negrito do original. */
export function TextoTdm({ texto, className }: { texto: string; className?: string }) {
  return (
    <span className={className}>
      {segmentos(texto).map((s, i) =>
        s.b ? (
          <strong key={i} className="font-semibold">
            {s.t}
          </strong>
        ) : (
          <span key={i}>{s.t}</span>
        ),
      )}
    </span>
  );
}

/** Ponto de cor do nível. As hipóteses usam um contorno tracejado (condição externa). */
export function Ponto({ nivel, invertido, className }: { nivel: Nivel; invertido?: boolean; className?: string }) {
  const style: CSSProperties =
    nivel === "hipoteses" && !invertido
      ? { border: `1.5px dashed ${cor(nivel)}` }
      : { background: invertido ? `hsl(${COR_NIVEL[nivel].fg})` : cor(nivel) };
  return <span aria-hidden="true" className={cn("mt-[6px] h-2 w-2 shrink-0 rounded-full", className)} style={style} />;
}

export type EstadoItem = "normal" | "ativo" | "ligado" | "apagado";

/** Um elemento da TdM, clicável, com o ponto de cor do seu nível. */
export function ItemTdm({
  chave,
  nivel,
  texto,
  estado,
  onEnter,
  onLeave,
  onSelect,
  selecionado,
}: {
  chave: string;
  nivel: Nivel;
  texto: string;
  estado: EstadoItem;
  onEnter: () => void;
  onLeave: () => void;
  onSelect: (porToque: boolean) => void;
  selecionado: boolean;
}) {
  const style: CSSProperties =
    estado === "ativo"
      ? { background: `hsl(${COR_NIVEL[nivel].hsl})`, color: `hsl(${COR_NIVEL[nivel].fg})` }
      : estado === "ligado"
        ? { background: cor(nivel, 0.14) }
        : {};
  const toque = useRef(false);
  return (
    <button
      type="button"
      data-k={chave}
      aria-pressed={selecionado}
      onPointerDown={(e) => {
        toque.current = e.pointerType === "touch";
      }}
      onClick={() => onSelect(toque.current)}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      style={style}
      className={cn(
        "flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] leading-[1.42] text-foreground transition-[opacity,background-color,box-shadow] duration-150",
        estado === "normal" && "hover:shadow-[inset_0_0_0_1px_hsl(var(--border))]",
        estado === "apagado" && "opacity-30 hover:opacity-60",
      )}
    >
      <Ponto nivel={nivel} invertido={estado === "ativo"} />
      <TextoTdm texto={texto} className="min-w-0 flex-1" />
    </button>
  );
}

/** Cabeçalho de nível: filete de cor por cima, nome, total e pergunta-guia. */
export function CabecalhoNivel({
  nivel,
  label,
  total,
  pergunta,
  foco,
  apagado,
  onClick,
  className,
  children,
}: {
  nivel: Nivel;
  label: string;
  total: number;
  pergunta: string;
  foco: boolean;
  apagado: boolean;
  onClick: () => void;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={foco}
      className={cn(
        "flex flex-col items-start gap-1 px-2 pb-3 pt-3 text-left transition-opacity duration-200",
        apagado && "opacity-40",
        className,
      )}
      style={{ borderTop: `${foco ? 5 : 3}px ${nivel === "hipoteses" ? "dashed" : "solid"} ${cor(nivel)}` }}
    >
      <span className="flex items-baseline gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-foreground">{label}</span>
        <span className="text-xs text-muted-foreground">{total}</span>
      </span>
      <span className="text-[13px] leading-snug text-muted-foreground">{pergunta}</span>
      {children}
    </button>
  );
}
