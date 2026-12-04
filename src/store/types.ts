export interface propsFinderContentItem {
  label: string;
  icon: string;
  items?: propsFinderContentItem[];
}
export interface propsItemGroup {
  label?: string;
  selected?: boolean;
  color?: string;
  items?: Array<propsFinderContentItem>
}

export interface propsGroup {
  label?: string;
  items?: Array<propsItemGroup>
}

export type WindowKind =
  | "finder"
  | "about"
  | "settings"
  | "forceQuit"
  | "power"
  | "getInfo"
  | "chrome"
  | "messages"
  | "notes"
  | "maps"
  | "appStore"
  | "contacts"
  | "mail"
  | "podcasts"
  | "reminders"
  | "trash";

export type PowerMode = "sleep" | "restart" | "shutdown";

export interface finderTyped {
  id: number;
  active: boolean;
  kind: WindowKind;
  z: number;
  power?: PowerMode;
}

export interface propsFinderTyped {
  finders: finderTyped[];
}
