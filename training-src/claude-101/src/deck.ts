import { createContext, useContext, type ComponentType } from "react";

export interface SlideDef {
  id: string;
  title: string;
  Component: ComponentType;
}

export interface SectionDef {
  id: string;
  num: string;
  title: string;
  blurb: string;
  slides: SlideDef[];
  soon?: boolean;
}

export interface FlatSlide extends SlideDef {
  key: string; // "section/slide", used in the URL hash
  section: SectionDef;
  index: number;
}

export function flatten(sections: SectionDef[]): FlatSlide[] {
  const out: FlatSlide[] = [];
  for (const section of sections)
    for (const s of section.slides) out.push({ ...s, key: `${section.id}/${s.id}`, section, index: out.length });
  return out;
}

export interface DeckApi {
  sections: SectionDef[];
  slides: FlatSlide[];
  current: FlatSlide;
  seen: Set<string>;
  goTo: (key: string) => void;
  next: () => void;
  lastVisited: string | null;
}

export const DeckContext = createContext<DeckApi | null>(null);

export function useDeck(): DeckApi {
  const d = useContext(DeckContext);
  if (!d) throw new Error("useDeck outside DeckContext");
  return d;
}

export function sectionProgress(section: SectionDef, seen: Set<string>) {
  const keys = section.slides.map((s) => `${section.id}/${s.id}`);
  const done = keys.filter((k) => seen.has(k)).length;
  return { done, total: keys.length, complete: done === keys.length };
}
