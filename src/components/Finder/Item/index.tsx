import React from "react";
import {
  Container, Imaging, ContainerImage, LabelFile,
} from './styles';
import png from './images/png.png';
import plain from './images/plain.png';
import quick from './images/quick.png';
import text from './images/text.png';
import folder from './images/folder.png';

interface ItemProps {
  label: string;
  icon: string;
  onOpen?: () => void;
}

export const Item: React.FC<ItemProps> = ({ label, icon, onOpen }) => {

  const getImage = () => {
    return icon === "png" ? png : icon === "quick" ? quick : icon === "text" ? text : icon === "folder" ? folder : plain;
  }

  return (
    <Container
      $clickable={Boolean(onOpen)}
      onClick={onOpen}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={onOpen ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      } : undefined}
    >
      <ContainerImage>
        <Imaging src={getImage()} alt=""></Imaging>
      </ContainerImage>
      <LabelFile>{label}</LabelFile>
    </Container>
  );
};
