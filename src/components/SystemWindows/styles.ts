import styled from "styled-components";

export const Shell = styled.div<{ $width: number; $height: number; $x: number; $y: number; $z: number }>`
  position: absolute;
  left: ${(props) => props.$x}px;
  top: ${(props) => props.$y}px;
  width: ${(props) => props.$width}px;
  height: ${(props) => props.$height}px;
  z-index: ${(props) => props.$z};
  display: flex;
  flex-direction: column;
  background: var(--surface);
  color: var(--text);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0px 0px 1px 1px rgba(0, 0, 0, 0.35), 0px 18px 40px rgba(0, 0, 0, 0.28);
  user-select: none;

  input, textarea, select {
    user-select: text;
  }
`;

export const TitleBar = styled.div`
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  background: var(--surface-muted);
  border-bottom: 0.5px solid var(--line);
  cursor: grab;
  touch-action: none;

  &:active {
    cursor: grabbing;
  }

  &:hover img {
    visibility: visible;
  }
`;

export const Lights = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`;

export const Light = styled.button<{ $color: string }>`
  width: 12px;
  height: 12px;
  border: 0;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: ${(props) => props.$color};

  img {
    width: 8px;
    height: 8px;
    visibility: hidden;
  }
`;

export const Title = styled.div`
  flex: 1;
  text-align: center;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  margin-right: 52px;
`;

export const Body = styled.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  background: var(--surface);
`;

export const Padded = styled.div`
  padding: 22px 26px 26px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  color: var(--text);
`;

export const Heading = styled.h2`
  margin: 0;
  font-size: 22px;
  font-weight: 650;
`;

export const Subtitle = styled.p`
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--text-secondary);
`;

export const SpecList = styled.dl`
  margin: 18px 0 0;
  display: grid;
  grid-template-columns: 140px 1fr;
  row-gap: 8px;
  font-size: 13px;

  dt {
    color: var(--text-secondary);
  }

  dd {
    margin: 0;
  }
`;

export const TextButton = styled.button`
  margin-top: 16px;
  border: 0;
  background: transparent;
  color: #007aff;
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;
  padding: 0;
`;

export const DialogActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 22px;
`;

export const ActionButton = styled.button<{ $primary?: boolean }>`
  min-width: 84px;
  height: 28px;
  border-radius: 6px;
  border: 0.5px solid ${(props) => (props.$primary ? "#007aff" : "var(--line)")};
  background: ${(props) => (props.$primary ? "#007aff" : "var(--button)")};
  color: ${(props) => (props.$primary ? "#ffffff" : "var(--text)")};
  font-family: inherit;
  font-size: 13px;
  cursor: pointer;

  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
`;

export const Split = styled.div<{ $sidebar: number }>`
  height: 100%;
  display: grid;
  grid-template-columns: ${(props) => props.$sidebar}px 1fr;
`;

export const Side = styled.div`
  background: var(--sidebar);
  border-right: 0.5px solid var(--line);
  overflow: auto;
  padding: 10px 8px;
`;

export const SideButton = styled.button<{ $selected?: boolean }>`
  width: 100%;
  text-align: left;
  border: 0;
  border-radius: 6px;
  background: ${(props) => (props.$selected ? "var(--selected)" : "transparent")};
  color: var(--text);
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 13px;
  padding: 7px 10px;
  cursor: pointer;
`;

export const Main = styled.div`
  overflow: auto;
  padding: 18px 22px 24px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
`;

export const Field = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 0.5px solid var(--line);
  font-size: 13px;
`;

export const TextInput = styled.input`
  height: 28px;
  border-radius: 6px;
  border: 0.5px solid var(--line);
  background: var(--field);
  color: var(--text);
  padding: 0 8px;
  font-family: inherit;
  font-size: 13px;
  width: 220px;
`;

export const SelectInput = styled.select`
  height: 28px;
  border-radius: 6px;
  border: 0.5px solid var(--line);
  background: var(--field);
  color: var(--text);
  font-family: inherit;
  font-size: 13px;
  padding: 0 8px;
`;

export const RangeInput = styled.input`
  width: 180px;
`;

export const Note = styled.p`
  margin: 14px 0 0;
  font-size: 12px;
  color: var(--text-secondary);
`;

export const AppRow = styled.button<{ $selected?: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 0;
  background: ${(props) => (props.$selected ? "#007aff" : "transparent")};
  color: ${(props) => (props.$selected ? "#ffffff" : "var(--text)")};
  border-radius: 6px;
  padding: 6px 8px;
  cursor: pointer;
  text-align: left;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 13px;

  img {
    width: 28px;
    height: 28px;
  }
`;

export const SearchRow = styled.form`
  display: flex;
  gap: 8px;
  padding: 10px;
  border-bottom: 0.5px solid var(--line);
`;

export const GrowInput = styled.input`
  flex: 1;
  height: 28px;
  border-radius: 6px;
  border: 0.5px solid var(--line);
  background: var(--field);
  color: var(--text);
  padding: 0 10px;
  font-family: inherit;
  font-size: 13px;
`;

export const Page = styled.div`
  padding: 28px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
`;

export const ChatLine = styled.div<{ $mine?: boolean }>`
  align-self: ${(props) => (props.$mine ? "flex-end" : "flex-start")};
  max-width: 70%;
  margin: 4px 12px;
  padding: 8px 10px;
  border-radius: 12px;
  background: ${(props) => (props.$mine ? "#007aff" : "var(--bubble)")};
  color: ${(props) => (props.$mine ? "#ffffff" : "var(--text)")};
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 13px;
`;

export const Thread = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
  justify-content: flex-end;
  padding: 8px 0;
`;

export const MapCanvas = styled.div`
  height: 280px;
  margin: 16px;
  border-radius: 12px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.15), transparent 40%),
    linear-gradient(90deg, rgba(120, 170, 110, 0.35) 1px, transparent 1px),
    linear-gradient(rgba(120, 170, 110, 0.35) 1px, transparent 1px),
    #d7e7c8;
  background-size: auto, 28px 28px, 28px 28px, auto;
  position: relative;
`;

export const Pin = styled.div`
  position: absolute;
  left: 46%;
  top: 42%;
  transform: translate(-50%, -100%);
  background: #ff3b30;
  color: white;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 10px;
`;

export const CardGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`;

export const Card = styled.div`
  border: 0.5px solid var(--line);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 13px;
`;

export const NoteEditor = styled.textarea`
  width: 100%;
  height: 100%;
  border: 0;
  background: transparent;
  color: var(--text);
  resize: none;
  outline: none;
  padding: 16px 18px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 14px;
  box-sizing: border-box;
`;

export const CheckRow = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 4px;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 14px;
  border-bottom: 0.5px solid var(--line);
`;
