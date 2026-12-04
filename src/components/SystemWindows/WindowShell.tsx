import React from "react";
import buttonRed from "../Finder/button_red.svg";
import buttonYellow from "../Finder/button_yellow.svg";
import buttonGreen from "../Finder/button_green.svg";
import { useWindowDrag } from "../useWindowDrag";
import { Body, Light, Lights, Shell, Title, TitleBar } from "./styles";
import { theme } from "../../types";

interface WindowShellProps {
  title: string;
  width: number;
  height: number;
  zIndex: number;
  originX: number;
  originY: number;
  onClose: () => void;
  onFocus: () => void;
  children: React.ReactNode;
}

export const windowOrigin = (id: number, x: number, y: number) => ({
  x: x + (id % 6) * 28,
  y: y + (id % 5) * 24,
});

export const WindowShell: React.FC<WindowShellProps> = ({
  title,
  width,
  height,
  zIndex,
  originX,
  originY,
  onClose,
  onFocus,
  children,
}) => {
  const { pos, dragHandlers } = useWindowDrag({ x: originX, y: originY });

  return (
    <Shell
      $width={width}
      $height={height}
      $x={pos.x}
      $y={pos.y}
      $z={zIndex}
      onMouseDown={onFocus}
    >
      <TitleBar
        {...dragHandlers}
        onPointerDown={(event) => {
          onFocus();
          dragHandlers.onPointerDown(event);
        }}
        style={{ touchAction: "none" }}
      >
        <Lights>
          <Light
            type="button"
            data-no-drag="true"
            $color={theme.color.red}
            aria-label="Fechar"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
          >
            <img src={buttonRed} alt="" draggable={false} />
          </Light>
          <Light type="button" data-no-drag="true" $color={theme.color.yellow} aria-label="Minimizar" tabIndex={-1}>
            <img src={buttonYellow} alt="" draggable={false} />
          </Light>
          <Light type="button" data-no-drag="true" $color={theme.color.green} aria-label="Zoom" tabIndex={-1}>
            <img src={buttonGreen} alt="" draggable={false} />
          </Light>
        </Lights>
        <Title>{title}</Title>
      </TitleBar>
      <Body>{children}</Body>
    </Shell>
  );
};
