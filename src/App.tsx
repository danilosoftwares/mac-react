import logo from './limpo.jpeg';
import { MenuMac } from './components/MenuMac';
import { Dock, DockAppItem } from './components/DockContainer';
import './App.css';
import { menu } from './data/menu';
import { RootState } from "./store";
import { useDispatch, useSelector } from 'react-redux';
import { closeFront, openWindow } from "./store/store";
import { Desktop } from './components/Desktop';
import { useEffect, useState } from 'react';
import moment from 'moment/moment.js'
import { PowerMode, WindowKind } from "./store/types";
import { publicAsset } from "./publicAsset";

function App() {

  const dispatch = useDispatch();
  const listFinders = useSelector((state: RootState) => state.list);
  const [menuChanged, setMenuChanged] = useState(menu);

  useEffect(()=>{
    const newValue = {...menu};
    newValue.right[4].label = moment().format('ddd MMM DD');    
    newValue.right[5].label = moment().format('h:mm a');    
    setMenuChanged(newValue);
  },[]);

  const open = (kind: WindowKind, power?: PowerMode) => {
    dispatch(openWindow({ kind, power }));
  };

  const onMenuAction = (action: string) => {
    switch (action) {
      case "about":
        open("about");
        break;
      case "settings":
        open("settings");
        break;
      case "forceQuit":
        open("forceQuit");
        break;
      case "sleep":
        open("power", "sleep");
        break;
      case "restart":
        window.location.reload();
        break;
      case "shutdown":
        open("power", "shutdown");
        break;
      case "newFinder":
        open("finder");
        break;
      case "getInfo":
        open("getInfo");
        break;
      case "closeFront":
        dispatch(closeFront());
        break;
      case "appStore":
        open("appStore");
        break;
      default: {
        const kinds: WindowKind[] = [
          "finder",
          "about",
          "settings",
          "forceQuit",
          "getInfo",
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
        if (kinds.includes(action as WindowKind)) {
          open(action as WindowKind);
        }
        break;
      }
    }
  };

  const dockItems: DockAppItem[] = [
    { label: "Finder", source: publicAsset("/dock/Finder.png"), onClick: () => open("finder") },
    { label: "Chrome", source: publicAsset("/dock/Chrome.png"), onClick: () => open("chrome") },
    { label: "App Store", source: publicAsset("/dock/AppStore.png"), onClick: () => open("appStore") },
    { label: "Mensagens", source: publicAsset("/dock/Messages.png"), onClick: () => open("messages") },
    { label: "Mapas", source: publicAsset("/dock/maps.png"), onClick: () => open("maps") },
    { label: "Contatos", source: publicAsset("/dock/Contacts.png"), onClick: () => open("contacts") },
    { label: "Mail", source: publicAsset("/dock/email.png"), onClick: () => open("mail") },
    { label: "Podcasts", source: publicAsset("/dock/Podcasts.png"), onClick: () => open("podcasts") },
    { label: "Lembretes", source: publicAsset("/dock/Reminders.png"), onClick: () => open("reminders") },
    { label: "Notas", source: publicAsset("/dock/Notes.png"), onClick: () => open("notes") },
    { label: "Ajustes", source: publicAsset("/dock/SystemPreferences.png"), onClick: () => open("settings") },
    { label: "Lixeira", source: publicAsset("/dock/Bin.png"), separatorBefore: true, onClick: () => open("trash") },
  ];

  return (
    <div className="App">
      <img src={logo} className="App-logo" alt="logo" />
      <MenuMac data={menuChanged} onAction={onMenuAction} />
      <Desktop finders={listFinders ? listFinders : []}></Desktop>
      <Dock items={dockItems} />
    </div>
  );
}

export default App;
