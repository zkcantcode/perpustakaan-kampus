export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "cara-kerja", label: "Cara kerja" },
  { id: "aturan", label: "Aturan" },
  { id: "konsep", label: "Konsep" },
  { id: "proyek", label: "Proyek" },
  { id: "anggota", label: "Anggota" },
];
