import styled from "styled-components";

const ICON_SIZE = 48;

export const DockRoot = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 400;
`;

export const DockBar = styled.div`
  position: relative;
  pointer-events: auto;
  display: flex;
  align-items: flex-end;
  flex-wrap: nowrap;
  height: 64px;
  padding: 6px 8px;
  background: var(--dock);
  border: 0.5px solid var(--dock-edge);
  box-sizing: border-box;
  backdrop-filter: blur(24px);
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  user-select: none;
`;

export const ItemSlot = styled.div<{ $front: number }>`
  position: relative;
  width: ${ICON_SIZE}px;
  height: ${ICON_SIZE}px;
  margin: 0 2px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: ${(props) => Math.round(props.$front * 10)};
`;

export const DockItemButton = styled.button<{ $scale: number }>`
  width: ${ICON_SIZE}px;
  height: ${ICON_SIZE}px;
  padding: 0;
  border: 0;
  background: transparent;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  cursor: pointer;
  transform: scale(${(props) => props.$scale});
  transform-origin: center bottom;
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid rgba(0, 99, 178, 0.8);
    outline-offset: 2px;
    border-radius: 10px;
  }
`;

export const DockTooltip = styled.span<{ $lift: number }>`
  position: absolute;
  left: 50%;
  bottom: calc(100% + ${(props) => props.$lift}px);
  transform: translateX(-50%);
  background: rgba(30, 30, 30, 0.92);
  color: #ffffff;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.02em;
  padding: 4px 8px;
  border-radius: 6px;
  white-space: nowrap;
  pointer-events: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);

  &::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent;
    border-top-color: rgba(30, 30, 30, 0.92);
  }
`;

export const DockSeparator = styled.div`
  width: 1px;
  height: 36px;
  margin: 0 6px 6px;
  background: rgba(0, 0, 0, 0.18);
  align-self: center;
  flex-shrink: 0;
`;
