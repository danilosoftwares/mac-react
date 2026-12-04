import React, { useState } from "react";
import { PowerMode } from "../../store/types";
import { ActionButton, DialogActions, Heading, Padded, Subtitle } from "./styles";
import { windowOrigin, WindowShell } from "./WindowShell";

interface PowerDialogProps {
  windowId: number;
  zIndex: number;
  power: PowerMode;
  onClose: () => void;
  onFocus: () => void;
}

const copy: Record<PowerMode, { title: string; question: string; confirm: string }> = {
  sleep: {
    title: "Dormir",
    question: "O Mac iria dormir agora.",
    confirm: "Dormir",
  },
  restart: {
    title: "Reiniciar",
    question: "Tem certeza de que deseja reiniciar o computador?",
    confirm: "Reiniciar",
  },
  shutdown: {
    title: "Desligar",
    question: "Tem certeza de que deseja desligar o computador agora?",
    confirm: "Desligar",
  },
};

export const PowerDialog: React.FC<PowerDialogProps> = ({ windowId, zIndex, power, onClose, onFocus }) => {
  const origin = windowOrigin(windowId, 260, 160);
  const [done, setDone] = useState(false);
  const text = copy[power];

  return (
    <WindowShell
      title={text.title}
      width={380}
      height={210}
      zIndex={zIndex}
      originX={origin.x}
      originY={origin.y}
      onClose={onClose}
      onFocus={onFocus}
    >
      <Padded>
        <Heading>{text.title}</Heading>
        <Subtitle>
          {done
            ? "Simulação concluída. Nenhuma alteração foi feita no sistema."
            : `${text.question} Isto é uma simulação e não desliga o computador.`}
        </Subtitle>
        <DialogActions>
          {done ? (
            <ActionButton type="button" $primary onClick={onClose}>
              OK
            </ActionButton>
          ) : (
            <>
              <ActionButton type="button" onClick={onClose}>
                Cancelar
              </ActionButton>
              <ActionButton type="button" $primary onClick={() => setDone(true)}>
                {text.confirm}
              </ActionButton>
            </>
          )}
        </DialogActions>
      </Padded>
    </WindowShell>
  );
};
