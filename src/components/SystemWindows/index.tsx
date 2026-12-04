import React from "react";
import { finderTyped } from "../../store/types";
import { AboutWindow } from "./AboutWindow";
import { AppKind, FakeAppWindow } from "./AppWindows";
import { ForceQuitWindow } from "./ForceQuitWindow";
import { GetInfoWindow } from "./GetInfoWindow";
import { PowerDialog } from "./PowerDialog";
import { SettingsWindow } from "./SettingsWindow";

interface SystemWindowProps {
  item: finderTyped;
  onClose: () => void;
  onFocus: () => void;
}

const appKinds: AppKind[] = [
  "chrome",
  "messages",
  "notes",
  "maps",
  "appStore",
  "contacts",
  "mail",
  "podcasts",
  "reminders",
  "trash",
];

const isAppKind = (kind: finderTyped["kind"]): kind is AppKind => appKinds.includes(kind as AppKind);

export const SystemWindow: React.FC<SystemWindowProps> = ({ item, onClose, onFocus }) => {
  const common = {
    windowId: item.id,
    zIndex: item.z,
    onClose,
    onFocus,
  };

  switch (item.kind) {
    case "about":
      return <AboutWindow {...common} />;
    case "settings":
      return <SettingsWindow {...common} />;
    case "forceQuit":
      return <ForceQuitWindow {...common} />;
    case "power":
      return <PowerDialog key={item.power ?? "sleep"} {...common} power={item.power ?? "sleep"} />;
    case "getInfo":
      return <GetInfoWindow {...common} />;
    case "finder":
      return null;
    default:
      if (isAppKind(item.kind)) {
        return <FakeAppWindow {...common} kind={item.kind} />;
      }
      return null;
  }
};
