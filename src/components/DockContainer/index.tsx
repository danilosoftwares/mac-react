import React, { useRef, useState } from "react";
import {
  DockBar,
  DockItemButton,
  DockRoot,
  DockSeparator,
  DockTooltip,
  ItemSlot,
} from "./styles";

export interface DockAppItem {
  label: string;
  source: string;
  onClick?: () => void;
  separatorBefore?: boolean;
}

interface DockProps {
  items: DockAppItem[];
}

const ICON_SIZE = 48;

const scaleForDistance = (distance: number) => {
  if (distance === 0) return 1.6;
  if (distance === 1) return 1.4;
  if (distance === 2) return 1.2;
  return 1;
};

export const Dock: React.FC<DockProps> = ({ items }) => {
  const barRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const updateIndexFromPointer = (clientX: number) => {
    const bar = barRef.current;
    if (!bar) {
      return;
    }

    let closest = -1;
    let closestDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((element, index) => {
      if (!element) {
        return;
      }
      const rect = element.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(clientX - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });

    setCurrentIndex((previous) => (previous === closest ? previous : closest));
  };

  return (
    <DockRoot>
      <DockBar
        ref={barRef}
        role="menu"
        aria-label="Dock"
        onMouseEnter={(event) => updateIndexFromPointer(event.clientX)}
        onMouseMove={(event) => updateIndexFromPointer(event.clientX)}
        onMouseLeave={() => setCurrentIndex(-1)}
      >
        {items.map((item, index) => {
          const distance = currentIndex < 0 ? 99 : Math.abs(index - currentIndex);
          const scale = scaleForDistance(distance);
          const active = currentIndex === index;

          return (
            <React.Fragment key={item.label}>
              {item.separatorBefore ? <DockSeparator aria-hidden="true" /> : null}
              <ItemSlot
                $front={scale}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
              >
                {active ? (
                  <DockTooltip $lift={(scale - 1) * ICON_SIZE + 10}>{item.label}</DockTooltip>
                ) : null}
                <DockItemButton
                  type="button"
                  role="menuitem"
                  aria-label={item.label}
                  $scale={scale}
                  onClick={() => item.onClick?.()}
                >
                  <img src={item.source} alt="" draggable={false} />
                </DockItemButton>
              </ItemSlot>
            </React.Fragment>
          );
        })}
      </DockBar>
    </DockRoot>
  );
};
