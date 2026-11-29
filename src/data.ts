import {
  Backpack01Icon,
  BabyBed01Icon,
  PencilEdit02Icon,
  Quran01Icon,
} from "@hugeicons/core-free-icons";

export type Duration = "long" | "short";

export interface Program {
  id: string;
  name: string;
  icon: typeof BabyBed01Icon;
  color: "green" | "yellow" | "purple";
  prices: Record<Duration, number>; // ribu rupiah per pertemuan
}

export const DURATION_LABEL: Record<Duration, string> = {
  long: "1,5 jam",
  short: "1 jam",
};

export const PROGRAMS: Program[] = [
  { id: "preschool", name: "Preschool", icon: BabyBed01Icon, color: "green", prices: { long: 35, short: 30 } },
  { id: "calistung", name: "Calistung", icon: PencilEdit02Icon, color: "yellow", prices: { long: 35, short: 30 } },
  { id: "mengaji", name: "Mengaji", icon: Quran01Icon, color: "purple", prices: { long: 30, short: 25 } },
  { id: "sd", name: "SD (All Mapel)", icon: Backpack01Icon, color: "green", prices: { long: 35, short: 30 } },
];

export const PACKAGES = [4, 8, 12] as const;
export type PackageSize = (typeof PACKAGES)[number];

export const MAX_DISTANCE_KM = 8;
export const EXTRA_PER_KM = 2; // ribu per km

export const WA_NUMBER = "6289685811348";
export const PHONE_DISPLAY = "0896 8581 1348";

export const waLink = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
