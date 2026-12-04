import React, { useState } from "react";
import {
  FinderSide,
  FinderContainer,
  FinderCloseBar,
  FinderArea,
  FinderCircle,
  FinderLabelGroupFolders,
  FinderGroupFolders,
  FinderLabelGroup,
  FinderIconLabelGroup,
  FinderGroupLine,
  FinderContent,
  FinderIconButtonCircle,
  FinderSideList,
  FinderEmpty,
} from './styles';
import folder_label from './icon_finder_label.svg';
import button_red from './button_red.svg';
import button_yellow from './button_yellow.svg';
import button_green from './button_green.svg';
import { Header } from "./Header";
import { Item } from "./Item";
import { loadList } from "../../data/folders";
import { useWindowDrag } from "../useWindowDrag";
import { propsFinderContentItem, propsGroup, propsItemGroup } from "../../store/types";
import { useDispatch } from "react-redux";
import { decrement } from "../../store/store";

export interface prosFinderGroupLine {
  label?: string;
  selected?: boolean;
  color?: string;
  items?: Array<propsFinderContentItem>
}

interface propsFinder {
  left: number;
  top: number;
  id: number;
  zIndex?: number;
  onFocus?: () => void;
}

export const Finder: React.FC<propsFinder> = ({ id, left, top, zIndex = 1, onFocus }) => {
  const { pos, dragHandlers } = useWindowDrag({ x: left, y: top });
  const dispatch = useDispatch();

  const [listFiles, setListFiles] = useState<propsGroup[]>(loadList());
  const [stack, setStack] = useState<propsFinderContentItem[]>([]);
  const [forwardStack, setForwardStack] = useState<propsFinderContentItem[]>([]);

  const createGroup = (index: number, title?: string, list?: Array<propsItemGroup>) => {
    return (
      <FinderGroupFolders key={`${title}-${index}`}>
        <FinderLabelGroupFolders>{title}</FinderLabelGroupFolders>
        {createGroupList(title, list)}
      </FinderGroupFolders>
    );
  };

  const createGroupList = (title?: string, list?: Array<propsItemGroup>) => {
    return list?.map((item, index) => {
      return (
        <FinderGroupLine key={`${title}-${item.label}-${index}`} selected={item.selected} onClick={() => clickGroup(title, item.label)}>
          {item.color ? <FinderCircle color={item.color}></FinderCircle> : <FinderIconLabelGroup src={folder_label} alt=""></FinderIconLabelGroup>}
          <FinderLabelGroup>{item.label}</FinderLabelGroup>
        </FinderGroupLine>
      );
    });
  };

  const clickGroup = (group?: string, label?: string) => {
    const newList = listFiles.map((item) => {
      return {
        label: item.label,
        items: item.items?.map((subitem) => {
          return {
            label: subitem.label,
            color: subitem.color,
            items: subitem.items,
            selected: subitem.label === label && item.label === group,
          };
        }),
      };
    });
    setListFiles(newList);
    setStack([]);
    setForwardStack([]);
  };

  const readDataGroup = () => {
    return listFiles.map((item, index) => {
      return createGroup(index, item.label, item.items);
    });
  };

  const selectedEntry = (): propsItemGroup | undefined => {
    for (const group of listFiles) {
      const found = group.items?.find((item) => item.selected);
      if (found) {
        return found;
      }
    }
    return undefined;
  };

  const currentFolder = stack.length > 0 ? stack[stack.length - 1] : undefined;
  const visibleItems = currentFolder ? (currentFolder.items ?? []) : (selectedEntry()?.items ?? []);
  const headerLabel = currentFolder?.label ?? selectedEntry()?.label;

  const openFolder = (item: propsFinderContentItem) => {
    if (item.icon !== "folder") {
      return;
    }
    setStack((previous) => [...previous, item]);
    setForwardStack([]);
  };

  const goBack = () => {
    if (stack.length === 0) {
      return;
    }
    const leaving = stack[stack.length - 1];
    setStack(stack.slice(0, -1));
    setForwardStack((previous) => [leaving, ...previous]);
  };

  const goForward = () => {
    if (forwardStack.length === 0) {
      return;
    }
    const [next, ...rest] = forwardStack;
    setStack((previous) => [...previous, next]);
    setForwardStack(rest);
  };

  return (
    <FinderContainer
      left={pos.x}
      top={pos.y}
      onMouseDown={onFocus}
      style={{ zIndex }}
    >
      <FinderSide>
        <FinderCloseBar
          {...dragHandlers}
          onPointerDown={(event) => {
            onFocus?.();
            dragHandlers.onPointerDown(event);
          }}
        >
          <FinderCircle
            data-no-drag="true"
            color={"red"}
            onClick={(event) => {
              event.stopPropagation();
              dispatch(decrement(id));
            }}
          ><FinderIconButtonCircle src={button_red} alt="" draggable={false}></FinderIconButtonCircle> </FinderCircle>
          <FinderCircle color={"yellow"}><FinderIconButtonCircle src={button_yellow} alt="" draggable={false}></FinderIconButtonCircle> </FinderCircle>
          <FinderCircle color={"green"}><FinderIconButtonCircle src={button_green} alt="" draggable={false}></FinderIconButtonCircle> </FinderCircle>
        </FinderCloseBar>
        <FinderSideList>
          {readDataGroup()}
        </FinderSideList>
      </FinderSide>
      <FinderArea>
        <Header
          label={headerLabel}
          canBack={stack.length > 0}
          canForward={forwardStack.length > 0}
          onBack={goBack}
          onForward={goForward}
        />
        <FinderContent>
          {visibleItems.length === 0 ? (
            <FinderEmpty>Esta pasta está vazia</FinderEmpty>
          ) : (
            visibleItems.map((item, index) => (
              <Item
                key={`${item.label}-${index}`}
                label={item.label}
                icon={item.icon}
                onOpen={item.icon === "folder" ? () => openFolder(item) : undefined}
              />
            ))
          )}
        </FinderContent>
      </FinderArea>
    </FinderContainer>
  );
};
