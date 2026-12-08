import { Pin, MousePointer2, ChevronsDown, X } from "lucide-react";
import { VISUAL_NIVEL, seta } from "@/components/tdm/visual";
import { ORDEM_NIVEIS } from "@/lib/teoria-da-mudanca";

/** Guia rápido «Como ler»: abre ao passar o rato no botão (ou ao tocar) e fecha ao sair. */
export function GuiaLeitura({ onClose }: { onClose: () => void }) {
  return (
    <div
      id="tdm-guia"
      role="dialog"
      aria-label="Como ler a Teoria da Mudança"
      onMouseLeave={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      className="absolute left-0 top-full z-40 mt-3 flex w-[min(760px,calc(100vw-2rem))] flex-col gap-5 rounded-2xl border bg-card p-6 shadow-[0_24px_60px_rgb(25_59_105/0.18)] sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.1em] text-primary">GUIA RÁPIDO</p>
          <h2 className="mt-1 text-xl font-semibold text-secondary">Como ler e usar a Teoria da Mudança</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar o guia"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-secondary hover:bg-muted/70"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        <p className="text-[13px] font-semibold text-secondary">1. Uma cadeia de causa e efeito, da esquerda para a direita</p>
        <div className="grid grid-cols-6">
          {ORDEM_NIVEIS.map((n, i) => (
            <span
              key={n}
              className="-mr-1 flex min-h-[30px] items-center justify-center text-[10.5px] font-bold tracking-[0.06em]"
              style={{
                background: VISUAL_NIVEL[n].bg,
                color: VISUAL_NIVEL[n].fg,
                clipPath: seta(i === 0, 10),
                paddingLeft: i === 0 ? 8 : 14,
                paddingRight: 10,
              }}
            >
              {VISUAL_NIVEL[n].label}
            </span>
          ))}
        </div>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Lê-se como uma frase: <em>se</em> temos estes recursos e <em>se</em> estas condições se verificam, <em>então</em>{" "}
          realizamos atividades, que geram resultados contáveis, que levam a mudanças nas pessoas e contribuem para impactos de
          longo prazo. Até aos outputs, depende do programa; os outcomes são o que ele provoca; os impactos são aquilo para que
          contribui.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            Icone: MousePointer2,
            titulo: "2. Passa o rato",
            texto: (
              <>
                Num elemento, acende tudo o que está ligado e abre a <strong>proposta de leitura</strong>: o que vem antes e o que
                vem a seguir.
              </>
            ),
          },
          {
            Icone: Pin,
            titulo: "3. Toca para fixar",
            texto: <>O elemento fica selecionado e a barra de cima resume as suas ligações em cada nível. «Limpar» desfaz.</>,
          },
          {
            Icone: ChevronsDown,
            titulo: "4. Recolhe para focar",
            texto: (
              <>
                Toca numa fase da faixa de setas, ou numa dimensão, para a recolher. As linhas juntam-se nela; os números dizem
                quantos elementos estão ligados.
              </>
            ),
          },
        ].map(({ Icone, titulo, texto }) => (
          <div key={titulo} className="flex flex-col gap-1.5">
            <Icone className="h-5 w-5 text-primary" />
            <p className="text-[13px] font-semibold text-secondary">{titulo}</p>
            <p className="text-[12.5px] leading-relaxed text-muted-foreground">{texto}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-[12.5px] text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: VISUAL_NIVEL.outcomes.bg }} />
          Ponto de cor: o nível do elemento
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ border: `1.5px dashed ${VISUAL_NIVEL.hipoteses.linha}` }} />
          Tracejado: hipótese, condição externa
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-[3px] w-6 rounded bg-slate-400" />
          Linha mais grossa: várias ligações juntas
        </span>
        <span>
          <strong className="text-secondary">Negrito</strong> = destaque do documento original
        </span>
      </div>
    </div>
  );
}
