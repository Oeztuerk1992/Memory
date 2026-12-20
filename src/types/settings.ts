export interface SettingOption {
  value: string;
  label: string;
}

export interface SettingGroup {
  name: string;
  title: string;
  icon: string;
  placeholder: string;
  options: SettingOption[];
}

export interface GameSettings {
  theme: string;
  player: string;
  board: number;
}
