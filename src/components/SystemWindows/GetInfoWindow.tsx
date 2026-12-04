import React from "react";
import { Heading, Padded, SpecList, Subtitle } from "./styles";
import { windowOrigin, WindowShell } from "./WindowShell";

interface GetInfoWindowProps {
  windowId: number;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
}

export const GetInfoWindow: React.FC<GetInfoWindowProps> = ({ windowId, zIndex, onClose, onFocus }) => {
  const origin = windowOrigin(windowId, 220, 120);

  return (
    <WindowShell
      title="Informações"
      width={380}
      height={340}
      zIndex={zIndex}
      originX={origin.x}
      originY={origin.y}
      onClose={onClose}
      onFocus={onFocus}
    >
      <Padded>
        <Heading>Macintosh HD</Heading>
        <Subtitle>Volume de demonstração</Subtitle>
        <SpecList>
          <dt>Tipo</dt>
          <dd>Volume APFS</dd>
          <dt>Tamanho</dt>
          <dd>245,3 GB</dd>
          <dt>Disponível</dt>
          <dd>128,4 GB</dd>
          <dt>Onde</dt>
          <dd>Mac</dd>
          <dt>Criado</dt>
          <dd>12 de novembro de 2020</dd>
          <dt>Modificado</dt>
          <dd>4 de dezembro de 2026</dd>
        </SpecList>
      </Padded>
    </WindowShell>
  );
};
