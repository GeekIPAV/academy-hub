import type { Nivel } from "@/data/teoria-da-mudanca";

/**
 * Aspeto de cada nível da Teoria da Mudança, com as cores da marca ALU.
 * bg: cor do nível; fg: texto sobre bg; linha: linhas e tracejados;
 * tint: fundo de um elemento ligado; texto: cor de texto pequeno com contraste.
 */
export const VISUAL_NIVEL: Record<
  Nivel,
  { label: string; num: string; pergunta: string; bg: string; fg: string; linha: string; tint: string; texto: string }
> = {
  inputs: { label: "INPUTS", num: "01", pergunta: "Com o que contamos?", bg: "#FFB90B", fg: "#193B69", linha: "#C28A00", tint: "rgb(255 185 11 / 0.16)", texto: "#8A6200" },
  hipoteses: { label: "HIPÓTESES", num: "02", pergunta: "O que tem de se verificar?", bg: "#7A3E10", fg: "#FFFFFF", linha: "#7A3E10", tint: "rgb(122 62 16 / 0.10)", texto: "#7A3E10" },
  atividades: { label: "ATIVIDADES", num: "03", pergunta: "O que fazemos?", bg: "#FF8226", fg: "#193B69", linha: "#FF8226", tint: "rgb(255 130 38 / 0.14)", texto: "#B84F08" },
  outputs: { label: "OUTPUTS", num: "04", pergunta: "O que se pode contar?", bg: "#A3D9D7", fg: "#193B69", linha: "#39938F", tint: "rgb(163 217 215 / 0.35)", texto: "#1F6F6C" },
  outcomes: { label: "OUTCOMES", num: "05", pergunta: "O que muda nas pessoas?", bg: "#0071A8", fg: "#FFFFFF", linha: "#008DD5", tint: "rgb(0 141 213 / 0.10)", texto: "#005D8C" },
  impactos: { label: "IMPACTOS", num: "06", pergunta: "Que diferença fica?", bg: "#D1273A", fg: "#FFFFFF", linha: "#EF4552", tint: "rgb(239 69 82 / 0.09)", texto: "#B11F30" },
};

/** Recorte em seta da faixa das fases (a primeira não tem entalhe à esquerda). */
export const seta = (primeira: boolean, ponta = 16) =>
  primeira
    ? `polygon(0 0, calc(100% - ${ponta}px) 0, 100% 50%, calc(100% - ${ponta}px) 100%, 0 100%)`
    : `polygon(0 0, calc(100% - ${ponta}px) 0, 100% 50%, calc(100% - ${ponta}px) 100%, 0 100%, ${ponta}px 50%)`;
