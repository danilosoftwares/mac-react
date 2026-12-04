import React, { useState } from "react";
import apple from "../../images/apple.svg";
import { Heading, Padded, SpecList, Subtitle, TextButton } from "./styles";
import { windowOrigin, WindowShell } from "./WindowShell";

interface AboutWindowProps {
  windowId: number;
  zIndex: number;
  onClose: () => void;
  onFocus: () => void;
}

export const AboutWindow: React.FC<AboutWindowProps> = ({ windowId, zIndex, onClose, onFocus }) => {
  const [more, setMore] = useState(false);
  const origin = windowOrigin(windowId, 140, 70);

  return (
    <WindowShell
      title="Sobre Este Mac"
      width={460}
      height={more ? 460 : 340}
      zIndex={zIndex}
      originX={origin.x}
      originY={origin.y}
      onClose={onClose}
      onFocus={onFocus}
    >
      <Padded>
        <img src={apple} alt="" width={46} height={46} />
        <Heading>macOS Big Sur</Heading>
        <Subtitle>Versão 11.7.10 — demonstração</Subtitle>
        <SpecList>
          <dt>Mac</dt>
          <dd>MacBook Pro (16 polegadas, 2021)</dd>
          <dt>Chip</dt>
          <dd>Apple M1 Pro</dd>
          <dt>Memória</dt>
          <dd>16 GB</dd>
          <dt>Número de série</dt>
          <dd>C02FAKE9MAC</dd>
        </SpecList>
        {more ? (
          <SpecList>
            <dt>Disco de inicialização</dt>
            <dd>Macintosh HD</dd>
            <dt>Gráficos</dt>
            <dd>Apple M1 Pro — 16 núcleos</dd>
            <dt>Garantia</dt>
            <dd>Cobertura de demonstração</dd>
          </SpecList>
        ) : null}
        <TextButton type="button" onClick={() => setMore((value) => !value)}>
          {more ? "Menos informações" : "Mais informações…"}
        </TextButton>
      </Padded>
    </WindowShell>
  );
};
