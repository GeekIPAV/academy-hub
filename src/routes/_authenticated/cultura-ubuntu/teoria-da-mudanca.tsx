import { createFileRoute } from "@tanstack/react-router";
import { TeoriaDaMudancaPage } from "@/components/tdm/TeoriaDaMudancaPage";
import { seo, titulo } from "@/lib/seo";

export const Route = createFileRoute("/_authenticated/cultura-ubuntu/teoria-da-mudanca")({
  head: () => ({
    meta: seo({
      title: titulo("Teoria da Mudança"),
      description: "Teoria da Mudança das Escolas Ubuntu: como os recursos e as atividades se ligam às mudanças nas pessoas.",
      privada: true,
    }),
  }),
  component: TeoriaDaMudancaPage,
});
