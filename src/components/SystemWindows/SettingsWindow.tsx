import React, { useState } from "react";
import { Appearance, useAppearance } from "../../theme/appearance";
import {
  Field,
  Heading,
  Main,
  Note,
  RangeInput,
  SelectInput,
  Side,
  SideButton,
  Split,
  TextInput,
} from "./styles";
import { windowOrigin, WindowShell } from "./WindowShell";

interface SettingsWindowProps {
  windowId: number;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
}

type SectionId = "geral" | "mesa" | "dock" | "som" | "rede" | "notificacoes";

const sections: Array<{ id: SectionId; label: string }> = [
  { id: "geral", label: "Geral" },
  { id: "mesa", label: "Mesa e Protetor" },
  { id: "dock", label: "Dock" },
  { id: "som", label: "Som" },
  { id: "rede", label: "Rede" },
  { id: "notificacoes", label: "Notificações" },
];

export const SettingsWindow: React.FC<SettingsWindowProps> = ({ windowId, zIndex, onClose, onFocus }) => {
  const origin = windowOrigin(windowId, 90, 54);
  const [section, setSection] = useState<SectionId>("geral");
  const [computerName, setComputerName] = useState("MacBook Pro de Big Sur");
  const { appearance, setAppearance } = useAppearance();
  const [wallpaper, setWallpaper] = useState("Lago");
  const [dockSize, setDockSize] = useState(48);
  const [magnify, setMagnify] = useState(true);
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [networkName, setNetworkName] = useState("Casa");
  const [notifications, setNotifications] = useState(true);
  const [badge, setBadge] = useState(true);

  const title = sections.find((item) => item.id === section)?.label ?? "Ajustes";

  return (
    <WindowShell
      title="Ajustes do Sistema"
      width={760}
      height={500}
      zIndex={zIndex}
      originX={origin.x}
      originY={origin.y}
      onClose={onClose}
      onFocus={onFocus}
    >
      <Split $sidebar={196}>
        <Side>
          {sections.map((item) => (
            <SideButton
              key={item.id}
              type="button"
              $selected={item.id === section}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </SideButton>
          ))}
        </Side>
        <Main>
          <Heading>{title}</Heading>
          {section === "geral" ? (
            <>
              <Field>
                Nome do computador
                <TextInput value={computerName} onChange={(event) => setComputerName(event.target.value)} />
              </Field>
              <Field>
                Aparência
                <SelectInput value={appearance} onChange={(event) => setAppearance(event.target.value as Appearance)}>
                  <option value="claro">Claro</option>
                  <option value="escuro">Escuro</option>
                  <option value="auto">Automático</option>
                </SelectInput>
              </Field>
            </>
          ) : null}
          {section === "mesa" ? (
            <Field>
              Papel de parede
              <SelectInput value={wallpaper} onChange={(event) => setWallpaper(event.target.value)}>
                <option value="Lago">Lago</option>
                <option value="Deserto">Deserto</option>
                <option value="Floresta">Floresta</option>
                <option value="Dinâmico">Dinâmico</option>
              </SelectInput>
            </Field>
          ) : null}
          {section === "dock" ? (
            <>
              <Field>
                Tamanho
                <RangeInput
                  type="range"
                  min={32}
                  max={72}
                  value={dockSize}
                  onChange={(event) => setDockSize(Number(event.target.value))}
                />
              </Field>
              <Field>
                Ampliação
                <SelectInput value={magnify ? "sim" : "nao"} onChange={(event) => setMagnify(event.target.value === "sim")}>
                  <option value="sim">Ativada</option>
                  <option value="nao">Desativada</option>
                </SelectInput>
              </Field>
            </>
          ) : null}
          {section === "som" ? (
            <>
              <Field>
                Volume de saída
                <RangeInput
                  type="range"
                  min={0}
                  max={100}
                  value={muted ? 0 : volume}
                  onChange={(event) => {
                    setMuted(false);
                    setVolume(Number(event.target.value));
                  }}
                />
              </Field>
              <Field>
                Mudo
                <SelectInput value={muted ? "sim" : "nao"} onChange={(event) => setMuted(event.target.value === "sim")}>
                  <option value="nao">Desligado</option>
                  <option value="sim">Ligado</option>
                </SelectInput>
              </Field>
            </>
          ) : null}
          {section === "rede" ? (
            <>
              <Field>
                Wi-Fi
                <SelectInput value={wifi ? "sim" : "nao"} onChange={(event) => setWifi(event.target.value === "sim")}>
                  <option value="sim">Conectado</option>
                  <option value="nao">Desligado</option>
                </SelectInput>
              </Field>
              <Field>
                Rede
                <TextInput value={networkName} onChange={(event) => setNetworkName(event.target.value)} disabled={!wifi} />
              </Field>
            </>
          ) : null}
          {section === "notificacoes" ? (
            <>
              <Field>
                Permitir notificações
                <SelectInput value={notifications ? "sim" : "nao"} onChange={(event) => setNotifications(event.target.value === "sim")}>
                  <option value="sim">Sim</option>
                  <option value="nao">Não</option>
                </SelectInput>
              </Field>
              <Field>
                Selo no ícone
                <SelectInput value={badge ? "sim" : "nao"} onChange={(event) => setBadge(event.target.value === "sim")}>
                  <option value="sim">Mostrar</option>
                  <option value="nao">Ocultar</option>
                </SelectInput>
              </Field>
            </>
          ) : null}
          <Note>
            {computerName} está em aparência {appearance}. Essa escolha vale nesta demonstração e continua depois de reiniciar. As outras opções ficam só nesta janela.
          </Note>
        </Main>
      </Split>
    </WindowShell>
  );
};
