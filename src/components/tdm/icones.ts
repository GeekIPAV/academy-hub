import { Brain, CircleDot, Footprints, Heart, IdCard, Wrench } from "lucide-react";
import type { DimensaoId } from "@/data/teoria-da-mudanca";

export const ICONE_DIMENSAO: Record<DimensaoId, React.ComponentType<{ className?: string }>> = {
  "desenvolvimento-integral": CircleDot,
  identidade: IdCard,
  comportamental: Footprints,
  competencias: Wrench,
  "atitudinal-afetiva": Heart,
  cognitiva: Brain,
};
