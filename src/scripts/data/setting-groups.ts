import type { SettingGroup, SettingOption } from "../../types/settings";

export const PLAYER_OPTIONS: SettingOption[] = [
  { value: "blue", label: "Blue" },
  { value: "orange", label: "Orange" },
];

export const SETTING_GROUPS: SettingGroup[] = [
  {
    name: "theme",
    title: "Game themes",
    icon: "palette",
    placeholder: "Theme",
    options: [
      { value: "code-vibes", label: "Code vibes theme" },
      { value: "gaming", label: "Gaming theme" },
    ],
  },
  {
    name: "player",
    title: "Choose player",
    icon: "chess-pawn",
    placeholder: "Player",
    options: PLAYER_OPTIONS,
  },
  {
    name: "board",
    title: "Board size",
    icon: "style",
    placeholder: "Board size",
    options: [
      { value: "16", label: "16 cards" },
      { value: "24", label: "24 cards" },
      { value: "36", label: "36 cards" },
    ],
  },
];
