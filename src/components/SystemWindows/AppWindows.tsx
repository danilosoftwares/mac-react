import React, { useMemo, useState } from "react";
import { WindowKind } from "../../store/types";
import {
  ActionButton,
  Card,
  CardGrid,
  ChatLine,
  CheckRow,
  GrowInput,
  Heading,
  Main,
  MapCanvas,
  NoteEditor,
  Page,
  Pin,
  SearchRow,
  Side,
  SideButton,
  Split,
  Subtitle,
  Thread,
} from "./styles";
import { windowOrigin, WindowShell } from "./WindowShell";

export type AppKind = Extract<
  WindowKind,
  "chrome" | "messages" | "notes" | "maps" | "appStore" | "contacts" | "mail" | "podcasts" | "reminders" | "trash"
>;

interface FakeAppWindowProps {
  kind: AppKind;
  windowId: number;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
}

const meta: Record<AppKind, { title: string; width: number; height: number; x: number; y: number }> = {
  chrome: { title: "Google Chrome", width: 860, height: 540, x: 70, y: 48 },
  messages: { title: "Mensagens", width: 740, height: 500, x: 110, y: 64 },
  notes: { title: "Notas", width: 760, height: 500, x: 100, y: 58 },
  maps: { title: "Mapas", width: 780, height: 520, x: 90, y: 52 },
  appStore: { title: "App Store", width: 720, height: 500, x: 120, y: 70 },
  contacts: { title: "Contatos", width: 640, height: 460, x: 150, y: 80 },
  mail: { title: "Mail", width: 760, height: 500, x: 130, y: 66 },
  podcasts: { title: "Podcasts", width: 680, height: 480, x: 140, y: 74 },
  reminders: { title: "Lembretes", width: 520, height: 440, x: 170, y: 88 },
  trash: { title: "Lixeira", width: 480, height: 380, x: 190, y: 100 },
};

const ChromeScreen: React.FC = () => {
  const [draft, setDraft] = useState("apple.com");
  const [page, setPage] = useState("apple.com");

  return (
    <>
      <SearchRow
        onSubmit={(event) => {
          event.preventDefault();
          setPage(draft.trim() || "apple.com");
        }}
      >
        <ActionButton type="button" onClick={() => setPage("apple.com")}>Início</ActionButton>
        <GrowInput
          aria-label="Endereço"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <ActionButton type="submit" $primary>Ir</ActionButton>
      </SearchRow>
      <Page>
        <Heading>{page}</Heading>
        <Subtitle>Página fictícia aberta no Chrome desta demonstração.</Subtitle>
        <p>Não há rede de verdade aqui. O endereço só troca o título da página.</p>
      </Page>
    </>
  );
};

interface Chat {
  id: string;
  name: string;
  messages: string[];
}

const MessagesScreen: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>([
    { id: "ana", name: "Ana", messages: ["Chegou?", "Tô saindo agora."] },
    { id: "lucas", name: "Lucas", messages: ["Te mandei o arquivo.", "Valeu!"] },
    { id: "equipe", name: "Equipe", messages: ["Reunião às 15h.", "Pode ser."] },
  ]);
  const [current, setCurrent] = useState("ana");
  const [draft, setDraft] = useState("");
  const chat = chats.find((item) => item.id === current) ?? chats[0];

  const send = () => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    setChats((list) => list.map((item) => (
      item.id === chat.id ? { ...item, messages: [...item.messages, text] } : item
    )));
    setDraft("");
  };

  return (
    <Split $sidebar={200}>
      <Side>
        {chats.map((item) => (
          <SideButton key={item.id} type="button" $selected={item.id === chat.id} onClick={() => setCurrent(item.id)}>
            {item.name}
          </SideButton>
        ))}
      </Side>
      <div style={{ display: "flex", flexDirection: "column", minHeight: 0 }}>
        <Thread>
          {chat.messages.map((message, index) => (
            <ChatLine key={`${message}-${index}`} $mine={index % 2 === 1}>{message}</ChatLine>
          ))}
        </Thread>
        <SearchRow
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <GrowInput aria-label="Mensagem" value={draft} onChange={(event) => setDraft(event.target.value)} />
          <ActionButton type="submit" $primary>Enviar</ActionButton>
        </SearchRow>
      </div>
    </Split>
  );
};

interface NoteItem {
  id: string;
  title: string;
  body: string;
}

const NotesScreen: React.FC = () => {
  const [notes, setNotes] = useState<NoteItem[]>([
    { id: "1", title: "Compras", body: "Pão\nCafé\nFrutas" },
    { id: "2", title: "Ideias", body: "Refazer o dock com ampliação." },
    { id: "3", title: "Reunião", body: "Levar o relatório de março." },
  ]);
  const [current, setCurrent] = useState("1");
  const note = notes.find((item) => item.id === current) ?? notes[0];

  return (
    <Split $sidebar={200}>
      <Side>
        {notes.map((item) => (
          <SideButton key={item.id} type="button" $selected={item.id === note.id} onClick={() => setCurrent(item.id)}>
            {item.title}
          </SideButton>
        ))}
      </Side>
      <NoteEditor
        aria-label="Nota"
        value={note.body}
        onChange={(event) => {
          const body = event.target.value;
          setNotes((list) => list.map((item) => (item.id === note.id ? { ...item, body } : item)));
        }}
      />
    </Split>
  );
};

const places = [
  { name: "Parque Ibirapuera", area: "São Paulo" },
  { name: "Copacabana", area: "Rio de Janeiro" },
  { name: "Mercado Municipal", area: "São Paulo" },
  { name: "Pelourinho", area: "Salvador" },
];

const MapsScreen: React.FC = () => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(places[0].name);
  const visible = useMemo(
    () => places.filter((place) => `${place.name} ${place.area}`.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  return (
    <>
      <SearchRow
        onSubmit={(event) => {
          event.preventDefault();
          if (visible[0]) {
            setSelected(visible[0].name);
          }
        }}
      >
        <GrowInput
          aria-label="Buscar no mapa"
          placeholder="Buscar lugar"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <ActionButton type="submit" $primary>Buscar</ActionButton>
      </SearchRow>
      <Split $sidebar={220}>
        <Side>
          {visible.length === 0 ? <Subtitle>Nenhum lugar</Subtitle> : visible.map((place) => (
            <SideButton
              key={place.name}
              type="button"
              $selected={place.name === selected}
              onClick={() => setSelected(place.name)}
            >
              {place.name}
            </SideButton>
          ))}
        </Side>
        <div>
          <MapCanvas>
            <Pin>{selected}</Pin>
          </MapCanvas>
        </div>
      </Split>
    </>
  );
};

const storeApps = [
  { name: "Pixelmator", detail: "Edição de imagem" },
  { name: "Things", detail: "Tarefas" },
  { name: "Bear", detail: "Notas" },
  { name: "Amphetamine", detail: "Utilitário" },
];

const AppStoreScreen: React.FC = () => {
  const [owned, setOwned] = useState<string[]>([]);

  return (
    <Page>
      <Heading>Descobrir</Heading>
      <CardGrid>
        {storeApps.map((app) => {
          const installed = owned.includes(app.name);
          return (
            <Card key={app.name}>
              <strong>{app.name}</strong>
              <span>{app.detail}</span>
              <ActionButton
                type="button"
                $primary={!installed}
                onClick={() => setOwned((list) => (
                  installed ? list.filter((name) => name !== app.name) : [...list, app.name]
                ))}
              >
                {installed ? "Aberto" : "Obter"}
              </ActionButton>
            </Card>
          );
        })}
      </CardGrid>
    </Page>
  );
};

const people = [
  { name: "Ana Souza", phone: "(11) 98888-1001", email: "ana@example.com" },
  { name: "Lucas Lima", phone: "(21) 97777-2002", email: "lucas@example.com" },
  { name: "Marina Dias", phone: "(31) 96666-3003", email: "marina@example.com" },
];

const ContactsScreen: React.FC = () => {
  const [current, setCurrent] = useState(people[0].name);
  const person = people.find((item) => item.name === current) ?? people[0];

  return (
    <Split $sidebar={200}>
      <Side>
        {people.map((item) => (
          <SideButton key={item.name} type="button" $selected={item.name === person.name} onClick={() => setCurrent(item.name)}>
            {item.name}
          </SideButton>
        ))}
      </Side>
      <Page>
        <Heading>{person.name}</Heading>
        <Subtitle>{person.phone}</Subtitle>
        <Subtitle>{person.email}</Subtitle>
      </Page>
    </Split>
  );
};

const mails = [
  { id: "1", from: "Ana Souza", subject: "Relatório de março", body: "Segue o relatório. Dá uma olhada quando puder." },
  { id: "2", from: "App Store", subject: "Seu recibo", body: "Esta é uma compra fictícia de demonstração." },
  { id: "3", from: "Lucas Lima", subject: "Arquivos", body: "Anexei as fotos da viagem. Nada foi enviado de verdade." },
];

const MailScreen: React.FC = () => {
  const [current, setCurrent] = useState(mails[0].id);
  const mail = mails.find((item) => item.id === current) ?? mails[0];

  return (
    <Split $sidebar={240}>
      <Side>
        {mails.map((item) => (
          <SideButton key={item.id} type="button" $selected={item.id === mail.id} onClick={() => setCurrent(item.id)}>
            {item.subject}
          </SideButton>
        ))}
      </Side>
      <Page>
        <Heading>{mail.subject}</Heading>
        <Subtitle>{mail.from}</Subtitle>
        <p>{mail.body}</p>
      </Page>
    </Split>
  );
};

const shows = ["Café com código", "Histórias curtas", "No caminho"];

const PodcastsScreen: React.FC = () => {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <Page>
      <Heading>Programas</Heading>
      <Main>
        {shows.map((show) => (
          <Card key={show}>
            <strong>{show}</strong>
            <ActionButton type="button" $primary={playing !== show} onClick={() => setPlaying(playing === show ? null : show)}>
              {playing === show ? "Pausar" : "Tocar"}
            </ActionButton>
          </Card>
        ))}
      </Main>
    </Page>
  );
};

const RemindersScreen: React.FC = () => {
  const [items, setItems] = useState([
    { id: "1", label: "Ligar para o cliente", done: false },
    { id: "2", label: "Enviar o contrato", done: true },
    { id: "3", label: "Comprar café", done: false },
  ]);

  return (
    <Page>
      <Heading>Hoje</Heading>
      {items.map((item) => (
        <CheckRow key={item.id}>
          <input
            type="checkbox"
            checked={item.done}
            onChange={() => setItems((list) => list.map((row) => (
              row.id === item.id ? { ...row, done: !row.done } : row
            )))}
          />
          <span style={{ textDecoration: item.done ? "line-through" : "none" }}>{item.label}</span>
        </CheckRow>
      ))}
    </Page>
  );
};

const TrashScreen: React.FC = () => {
  const [files, setFiles] = useState(["rascunho-velho.txt", "foto-duplicada.png", "instalador.dmg"]);

  return (
    <Page>
      <Heading>Lixeira</Heading>
      {files.length === 0 ? <Subtitle>A lixeira está vazia.</Subtitle> : files.map((file) => (
        <Subtitle key={file}>{file}</Subtitle>
      ))}
      <ActionButton type="button" $primary disabled={files.length === 0} onClick={() => setFiles([])}>
        Esvaziar lixeira
      </ActionButton>
    </Page>
  );
};

const screens: Record<AppKind, React.FC> = {
  chrome: ChromeScreen,
  messages: MessagesScreen,
  notes: NotesScreen,
  maps: MapsScreen,
  appStore: AppStoreScreen,
  contacts: ContactsScreen,
  mail: MailScreen,
  podcasts: PodcastsScreen,
  reminders: RemindersScreen,
  trash: TrashScreen,
};

export const FakeAppWindow: React.FC<FakeAppWindowProps> = ({ kind, windowId, zIndex, onClose, onFocus }) => {
  const info = meta[kind];
  const origin = windowOrigin(windowId, info.x, info.y);
  const Screen = screens[kind];

  return (
    <WindowShell
      title={info.title}
      width={info.width}
      height={info.height}
      zIndex={zIndex}
      originX={origin.x}
      originY={origin.y}
      onClose={onClose}
      onFocus={onFocus}
    >
      <Screen />
    </WindowShell>
  );
};
