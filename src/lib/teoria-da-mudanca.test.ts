import { describe, expect, it } from "vitest";
import { LIGACOES, TDM } from "@/data/teoria-da-mudanca";
import {
  cadeiaDe,
  construirGrafo,
  propostaDeLeitura,
  resumoLigacoes,
  segmentos,
  textoDe,
} from "@/lib/teoria-da-mudanca";

describe("Teoria da Mudança: dados", () => {
  for (const id of ["educadores", "estudantes"] as const) {
    const t = TDM[id];
    const L = LIGACOES[id];

    it(`${id}: cada atividade tem a sua lista de outputs, todos existentes`, () => {
      expect(L.atividadeOutputs).toHaveLength(t.atividades.length);
      L.atividadeOutputs.flat().forEach((o) => expect(t.outputs).toContain(o));
    });

    it(`${id}: as ligações só referem outputs, outcomes e impactos que existem`, () => {
      const oc = new Set(t.outcomes.map((e) => e.id));
      const im = new Set(t.impactos.map((e) => e.id));
      L.outputOutcomes.forEach(([outs, ocs]) => {
        outs.forEach((o) => expect(t.outputs).toContain(o));
        ocs.forEach((c) => expect(oc.has(c)).toBe(true));
      });
      Object.entries(L.outcomeImpactos).forEach(([c, ims]) => {
        expect(oc.has(c)).toBe(true);
        ims.forEach((m) => expect(im.has(m)).toBe(true));
      });
    });

    it(`${id}: nenhum outcome ou impacto fica sem ligação`, () => {
      const g = construirGrafo(id);
      t.outcomes.forEach((e) => expect(g.up[`c:${e.id}`]?.length ?? 0).toBeGreaterThan(0));
      t.impactos.forEach((e) => expect(g.up[`i:${e.id}`]?.length ?? 0).toBeGreaterThan(0));
    });
  }
});

describe("Teoria da Mudança: leitura", () => {
  const g = construirGrafo("educadores");

  it("a cadeia de um outcome inclui antecedentes e consequências", () => {
    const c = cadeiaDe("educadores", g, "c:e-oc-12");
    expect(c.has("i:e-im-11")).toBe(true);
    expect(c.has("o:Horas de formação")).toBe(true);
    expect(c.has("a:1")).toBe(true);
    expect(c.has("h:0")).toBe(true);
  });

  it("um input liga-se às hipóteses e a todas as atividades, sem acender o resto", () => {
    const c = cadeiaDe("educadores", g, "n:0");
    expect(c.has("a:7")).toBe(true);
    expect(c.has("h:2")).toBe(true);
    expect([...c].some((k) => k.startsWith("c:"))).toBe(false);
  });

  it("a proposta de leitura de um outcome tem antes, o próprio e depois", () => {
    const b = propostaDeLeitura("educadores", g, "c:e-oc-12");
    expect(b).toHaveLength(3);
    expect(b[1].destaque).toBe(true);
    expect(b[1].chaves).toEqual(["c:e-oc-12"]);
    expect(b[2].chaves).toEqual(["i:e-im-11", "i:e-im-04"]);
  });

  it("mantém o texto original, sem o sujeito repetido", () => {
    expect(textoDe("educadores", "c:e-oc-12")).toBe(
      "criam **laços de confiança e apoio** com o grupo com quem partilham a experiência Ubuntu",
    );
    expect(textoDe("educadores", "c:e-oc-12", true)).toMatch(/^Os\/as educadores\/as criam/);
  });

  it("resume as ligações por nível", () => {
    const k = "a:3";
    const r = resumoLigacoes("educadores", cadeiaDe("educadores", g, k), k);
    expect(r[0].texto).toBe("assenta em todos os inputs");
    expect(r[1].texto).toBe("depende de todas as hipóteses");
    expect(r.find((x) => x.nivel === "outputs")?.texto).toBe("gera 3 outputs");
  });

  it("separa os destaques a negrito", () => {
    expect(segmentos("a **b** c")).toEqual([
      { t: "a ", b: false },
      { t: "b", b: true },
      { t: " c", b: false },
    ]);
  });
});
