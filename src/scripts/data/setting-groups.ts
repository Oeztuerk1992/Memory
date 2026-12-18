import type { SettingGroup } from "../../types/settings";

export const SETTING_GROUPS: SettingGroup[] = [
  {
    name: "theme",
    title: "Game themes",
    icon: "palette",
    options: [
      { value: "code-vibes", label: "Code vibes theme" },
      { value: "gaming", label: "Gaming theme" },
    ],
  },
  {
    name: "player",
    title: "Choose player",
    icon: "chess-pawn",
    options: [
      { value: "blue", label: "Blue" },
      { value: "orange", label: "Orange" },
    ],
  },
  {
    name: "board",
    title: "Board size",
    icon: "style",
    options: [
      { value: "16", label: "16 cards" },
      { value: "24", label: "24 cards" },
      { value: "36", label: "36 cards" },
    ],
  },
];
