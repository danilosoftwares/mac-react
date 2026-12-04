import React, { useEffect, useState } from "react";
import {
  MenuBlur,
  MenuLeft,
  AppleImage,
  NavBarMac,
  NavUnordList,
  NavListItem,
  NavUnordListSub,
  NavLabel,
  NavListItemSub,
  NavLabelSub,
  NavListItemSubSeparete,
  NavUnordListSubLast,
  MenuRight,
  ImageChild,
  NavLabelSubShortCut,
  DivShortCut,
} from './styles';
import { ReactComponent as Logo } from './arrow_right.svg';
import { isStatusAction, StatusAction, StatusMenus } from "./StatusMenus";

interface objMenu {
  label?: string;
  image?: string;
  shortcut?: string;
  action?: string;
  child?: objMenu[];
}

interface objSide {
  left: objMenu[];
  right: objMenu[];
}

interface MenuLeftItensProps {
  data: objSide;
  onAction?: (action: string) => void;
}

interface StatusAnchor {
  key: string;
  action: StatusAction;
  top: number;
  right: number;
}

export const MenuMac: React.FC<MenuLeftItensProps> = ({ data, onAction }) => {
  const [status, setStatus] = useState<StatusAnchor | null>(null);

  useEffect(() => {
    if (!status) {
      return undefined;
    }
    const close = () => setStatus(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [status]);

  const activate = (action?: string) => {
    if (action && onAction) {
      onAction(action);
    }
  };

  const getChild = (child: objMenu[]) => {
    return child.map((value, index) => {
      return (value.label === "-" ?
        <NavListItemSubSeparete key={index}><div></div></NavListItemSubSeparete> :
        <NavListItemSub key={index} onClick={() => activate(value.action)}><NavLabelSub>{value.label} </NavLabelSub>
          {value.child ? <ImageChild><Logo /></ImageChild> : value.shortcut ? <DivShortCut><NavLabelSubShortCut>{value.shortcut} </NavLabelSubShortCut></DivShortCut> : null}
          {value.child ? <NavUnordListSubLast> <div>  {getChild(value.child)} </div></NavUnordListSubLast> : null}
        </NavListItemSub>)
    });
  }

  const openStatus = (event: React.MouseEvent<HTMLLIElement>, action: string | undefined, itemKey: string) => {
    if (!isStatusAction(action)) {
      return;
    }
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    setStatus((current) => {
      if (current?.key === itemKey) {
        return null;
      }
      return {
        key: itemKey,
        action,
        top: rect.bottom + 8,
        right: Math.max(8, window.innerWidth - rect.right),
      };
    });
  };

  return (
    <MenuBlur>
      <MenuLeft>
        <NavBarMac >
          <NavUnordList>
            {data.left.map((value, index) => {
              return (
                <NavListItem key={index}>
                  {value.label ? <NavLabel>{value.label}</NavLabel> : value.image ? <AppleImage src={value.image} alt="logo" /> : null}
                  {value.child ? <NavUnordListSub> <div>  {getChild(value.child)} </div></NavUnordListSub> : null}
                </NavListItem>)
            })}
          </NavUnordList>
        </NavBarMac>
      </MenuLeft>
      <MenuRight>
        <NavBarMac >
          <NavUnordList>
            {data.right.map((value, index) => {
              return (
                <NavListItem
                  key={index}
                  $pressable={isStatusAction(value.action)}
                  onClick={(event) => openStatus(event, value.action, `${value.action ?? "item"}-${index}`)}
                >
                  {value.label ? <NavLabel>{value.label}</NavLabel> : value.image ? <AppleImage src={value.image} alt={value.action ?? "status"} /> : null}
                  {value.child ? <NavUnordListSub> <div>  {getChild(value.child)} </div></NavUnordListSub> : null}
                </NavListItem>)
            })}
          </NavUnordList>
        </NavBarMac>
      </MenuRight>
      {status ? (
        <StatusMenus
          action={status.action}
          top={status.top}
          right={status.right}
          onOpen={(action) => {
            setStatus(null);
            activate(action);
          }}
        />
      ) : null}
    </MenuBlur>
  );
};
