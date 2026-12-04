import React, { useMemo, useState } from "react";
import styled from "styled-components";

export type StatusAction = "battery" | "control" | "search" | "wifi" | "calendar";

export const isStatusAction = (action?: string): action is StatusAction => {
  return action === "battery" || action === "control" || action === "search" || action === "wifi" || action === "calendar";
};

interface StatusMenusProps {
  action: StatusAction;
  top: number;
  right: number;
  onOpen: (action: string) => void;
}

const Panel = styled.div<{ $top: number; $right: number }>`
  position: fixed;
  top: ${(props) => props.$top}px;
  right: ${(props) => props.$right}px;
  width: 320px;
  max-height: 460px;
  overflow: auto;
  box-sizing: border-box;
  padding: 14px;
  background: var(--menu-panel);
  color: var(--menu-text);
  border: 0.5px solid var(--line);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
  backdrop-filter: blur(40px);
  border-radius: 14px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Title = styled.div`
  font-size: 13px;
  font-weight: 650;
  margin-bottom: 8px;
`;

const Big = styled.div`
  font-size: 28px;
  font-weight: 650;
  letter-spacing: -0.4px;
`;

const Muted = styled.div`
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  font-size: 13px;
`;

const Toggle = styled.button<{ $on: boolean }>`
  width: 44px;
  height: 26px;
  border: 0;
  border-radius: 13px;
  padding: 0;
  cursor: pointer;
  background: ${(props) => (props.$on ? "#34c759" : "rgba(120, 120, 128, 0.36)")};
  position: relative;

  &::after {
    content: "";
    position: absolute;
    top: 2px;
    left: ${(props) => (props.$on ? "20px" : "2px")};
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #ffffff;
  }
`;

const ListButton = styled.button<{ $active?: boolean }>`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  border: 0;
  border-radius: 8px;
  background: ${(props) => (props.$active ? "var(--selected)" : "transparent")};
  color: inherit;
  font-family: inherit;
  font-size: 13px;
  text-align: left;
  padding: 8px 10px;
  cursor: pointer;
`;

const SearchInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  height: 32px;
  border-radius: 8px;
  border: 0.5px solid var(--line);
  background: var(--field);
  color: var(--text);
  font-family: inherit;
  font-size: 13px;
  padding: 0 10px;
  margin-bottom: 8px;
`;

const TileGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 10px;
`;

const Tile = styled.button<{ $on: boolean }>`
  border: 0;
  border-radius: 12px;
  min-height: 64px;
  padding: 10px;
  text-align: left;
  cursor: pointer;
  background: ${(props) => (props.$on ? "#007aff" : "var(--field)")};
  color: ${(props) => (props.$on ? "#ffffff" : "inherit")};
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
`;

const Slider = styled.label`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  padding: 6px 0;
`;

const Week = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  margin-top: 12px;
`;

const WeekName = styled.div`
  text-align: center;
  font-size: 10px;
  color: var(--text-secondary);
  padding-bottom: 4px;
`;

const Day = styled.div<{ $today?: boolean; $marked?: boolean }>`
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  border-radius: 50%;
  background: ${(props) => (props.$today ? "#ff3b30" : "transparent")};
  color: ${(props) => (props.$today ? "#ffffff" : "inherit")};
  box-shadow: ${(props) => (props.$marked && !props.$today ? "inset 0 -2px 0 #007aff" : "none")};
`;

const LinkButton = styled.button`
  margin-top: 8px;
  border: 0;
  background: transparent;
  color: #007aff;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
`;

const networks = [
  { name: "Casa", detail: "Protegida · sinal forte" },
  { name: "Escritório", detail: "Protegida · sinal médio" },
  { name: "Café da esquina", detail: "Aberta · sinal fraco" },
  { name: "iPhone de Ana", detail: "Protegida · sinal forte" },
];

const catalog = [
  { label: "Finder", hint: "Aplicativo", action: "finder" },
  { label: "Chrome", hint: "Aplicativo", action: "chrome" },
  { label: "Ajustes do Sistema", hint: "Aplicativo", action: "settings" },
  { label: "App Store", hint: "Aplicativo", action: "appStore" },
  { label: "Mensagens", hint: "Aplicativo", action: "messages" },
  { label: "Mapas", hint: "Aplicativo", action: "maps" },
  { label: "Contatos", hint: "Aplicativo", action: "contacts" },
  { label: "Mail", hint: "Aplicativo", action: "mail" },
  { label: "Podcasts", hint: "Aplicativo", action: "podcasts" },
  { label: "Lembretes", hint: "Aplicativo", action: "reminders" },
  { label: "Notas", hint: "Aplicativo", action: "notes" },
  { label: "Lixeira", hint: "Aplicativo", action: "trash" },
  { label: "Macintosh HD", hint: "Disco", action: "getInfo" },
  { label: "Sobre este Mac", hint: "Informações", action: "about" },
];

const events = [
  { day: 4, title: "Reunião com o time", time: "10:00" },
  { day: 12, title: "Aniversário da Ana", time: "19:30" },
  { day: 18, title: "Entrega do site", time: "16:00" },
];

const monthNames = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

const weekNames = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

const WifiPanel = () => {
  const [enabled, setEnabled] = useState(true);
  const [connected, setConnected] = useState("Casa");

  return (
    <>
      <Row>
        Wi-Fi
        <Toggle type="button" $on={enabled} aria-pressed={enabled} onClick={() => setEnabled((value) => !value)} />
      </Row>
      {enabled ? (
        <>
          <Muted>Conectado em {connected}</Muted>
          {networks.map((network) => (
            <ListButton
              key={network.name}
              type="button"
              $active={network.name === connected}
              onClick={() => setConnected(network.name)}
            >
              {network.name}
              <Muted>{network.name === connected ? "Conectado" : network.detail}</Muted>
            </ListButton>
          ))}
        </>
      ) : (
        <Muted>Wi-Fi desligado. Nenhuma rede visível.</Muted>
      )}
    </>
  );
};

const BatteryPanel = () => {
  const [saver, setSaver] = useState(false);

  return (
    <>
      <Big>86%</Big>
      <Muted>Fonte de energia: Bateria</Muted>
      <Muted>{saver ? "8 h 40 min restantes" : "4 h 12 min restantes"}</Muted>
      <Row>
        Economia de energia
        <Toggle type="button" $on={saver} aria-pressed={saver} onClick={() => setSaver((value) => !value)} />
      </Row>
    </>
  );
};

const ControlPanel = ({ onOpen }: { onOpen: (action: string) => void }) => {
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [airdrop, setAirdrop] = useState(false);
  const [focus, setFocus] = useState(false);
  const [brightness, setBrightness] = useState(80);
  const [volume, setVolume] = useState(45);

  return (
    <>
      <TileGrid>
        <Tile type="button" $on={wifi} onClick={() => setWifi((value) => !value)}>Wi-Fi{wifi ? " · Casa" : " · Off"}</Tile>
        <Tile type="button" $on={bluetooth} onClick={() => setBluetooth((value) => !value)}>Bluetooth{bluetooth ? " · On" : " · Off"}</Tile>
        <Tile type="button" $on={airdrop} onClick={() => setAirdrop((value) => !value)}>AirDrop{airdrop ? " · Todos" : " · Off"}</Tile>
        <Tile type="button" $on={focus} onClick={() => setFocus((value) => !value)}>Não Perturbe{focus ? " · On" : " · Off"}</Tile>
      </TileGrid>
      <Slider>
        Brilho · {brightness}%
        <input type="range" min={0} max={100} value={brightness} onChange={(event) => setBrightness(Number(event.target.value))} />
      </Slider>
      <Slider>
        Volume · {volume}%
        <input type="range" min={0} max={100} value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
      </Slider>
      <LinkButton type="button" onClick={() => onOpen("settings")}>Abrir Ajustes do Sistema</LinkButton>
    </>
  );
};

const SearchPanel = ({ onOpen }: { onOpen: (action: string) => void }) => {
  const [query, setQuery] = useState("");
  const visible = catalog.filter((item) => item.label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <SearchInput
        autoFocus
        placeholder="Buscar"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {visible.length === 0 ? <Muted>Nenhum resultado</Muted> : null}
      {visible.map((item) => (
        <ListButton key={item.label} type="button" onClick={() => onOpen(item.action)}>
          {item.label}
          <Muted>{item.hint}</Muted>
        </ListButton>
      ))}
    </form>
  );
};

const CalendarPanel = () => {
  const now = useMemo(() => new Date(), []);
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  const marked = new Set(events.map((event) => event.day));
  const upcoming = events.filter((event) => event.day >= today);

  return (
    <>
      <Big>{now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</Big>
      <Muted>{now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</Muted>
      <Title style={{ marginTop: 14 }}>{monthNames[month]} {year}</Title>
      <Week>
        {weekNames.map((name) => <WeekName key={name}>{name}</WeekName>)}
        {cells.map((day, index) => (
          <Day key={`${day ?? "empty"}-${index}`} $today={day === today} $marked={day !== null && marked.has(day)}>
            {day ?? ""}
          </Day>
        ))}
      </Week>
      <Title style={{ marginTop: 12 }}>Próximos</Title>
      {(upcoming.length > 0 ? upcoming : events).map((event) => (
        <ListButton key={event.title} type="button" $active={event.day === today}>
          {event.title}
          <Muted>dia {event.day} · {event.time}</Muted>
        </ListButton>
      ))}
    </>
  );
};

const titles: Record<StatusAction, string> = {
  battery: "Bateria",
  control: "Central de Controle",
  search: "Busca",
  wifi: "Wi-Fi",
  calendar: "Calendário",
};

export const StatusMenus: React.FC<StatusMenusProps> = ({ action, top, right, onOpen }) => {
  return (
    <Panel
      $top={top}
      $right={right}
      onClick={(event) => event.stopPropagation()}
    >
      <Title>{titles[action]}</Title>
      {action === "wifi" ? <WifiPanel /> : null}
      {action === "battery" ? <BatteryPanel /> : null}
      {action === "control" ? <ControlPanel onOpen={onOpen} /> : null}
      {action === "search" ? <SearchPanel onOpen={onOpen} /> : null}
      {action === "calendar" ? <CalendarPanel /> : null}
    </Panel>
  );
};
