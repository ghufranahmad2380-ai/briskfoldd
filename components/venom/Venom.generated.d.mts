import type { ComponentType } from "react";
declare const Venom: ComponentType<{
  text: string; link: string; buttonHeight: number; sidePadding: number;
  font: { fontFamily: string; fontSize: number; fontWeight: number };
  customCursor?: boolean; quality?: "low" | "balanced" | "high";
  physics?: { maxStrands?: number; awareness?: number; reach?: number };
}>;
export default Venom;
