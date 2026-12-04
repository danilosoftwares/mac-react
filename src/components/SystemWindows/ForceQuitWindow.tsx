import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { closeKind } from "../../store/store";
import { WindowKind } from "../../store/types";
import { publicAsset } from "../../publicAsset";
import { ActionButton, AppRow, DialogActions, Note, Padded, Side, Split } from "./styles";
import { windowOrigin, WindowShell } from "./WindowShell";

interface ForceQuitWindowProps {
  windowId: number;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
}

interface QuitApp {
  name: string;
  kind: WindowKind;
  source: string;
}

const apps: QuitApp[] = [
  { name: "Finder", kind: "finder", source: publicAsset("/dock/Finder.png") },
  { name: "Google Chrome", kind: "chrome", source: publicAsset("/dock/Chrome.png") },
  { name: "App Store", kind: "appStore", source: publicAsset("/dock/AppStore.png") },
  { name: "Mensagens", kind: "messages", source: publicAsset("/dock/Messages.png") },
  { name: "Mapas", kind: "maps", source: publicAsset("/dock/maps.png") },
  { name: "Notas", kind: "notes", source: publicAsset("/dock/Notes.png") },
  { name: "Ajustes do Sistema", kind: "settings", source: publicAsset("/dock/SystemPreferences.png") },
];

export const ForceQuitWindow: React.FC<ForceQuitWindowProps> = ({ windowId, zIndex, onClose, onFocus }) => {
  const origin = windowOrigin(windowId, 180, 90);
  const dispatch = useDispatch();
  const [running, setRunning] = useState(apps);
  const [selected, setSelected] = useState<WindowKind | null>(null);
  const [notice, setNotice] = useState("Se um app não estiver respondendo, force o encerramento.");

  const quit = () => {
    if (!selected) {
      return;
    }
    const app = running.find((item) => item.kind === selected);
    dispatch(closeKind(selected));
    setRunning((current) => current.filter((item) => item.kind !== selected));
    setNotice(app ? `${app.name} foi encerrado nesta demonstração.` : notice);
    setSelected(null);
  };

  return (
    <WindowShell
      title="Forçar Encerramento"
      width={440}
      height={360}
      zIndex={zIndex}
      originX={origin.x}
      originY={origin.y}
      onClose={onClose}
      onFocus={onFocus}
    >
      <Split $sidebar={220}>
        <Side>
          {running.map((app) => (
            <AppRow
              key={app.kind}
              type="button"
              $selected={selected === app.kind}
              onClick={() => setSelected(app.kind)}
            >
              <img src={app.source} alt="" />
              {app.name}
            </AppRow>
          ))}
        </Side>
        <Padded>
          <Note>{notice}</Note>
          <DialogActions>
            <ActionButton type="button" $primary disabled={!selected} onClick={quit}>
              Forçar encerramento
            </ActionButton>
          </DialogActions>
        </Padded>
      </Split>
    </WindowShell>
  );
};
