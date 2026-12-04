import styled from "styled-components";
import { prosFinderGroupLine } from ".";
import { theme } from "../../types";

interface propsFinderContainer {
  left: number;
  top: number;
}

export const FinderContainer = styled.div<propsFinderContainer>`
  position: absolute;
  left: ${props => props.left + "px"};
  top: ${props => props.top + "px"};
  height: 620px;
  width: 800px;

  box-shadow: 0px 0px 1px 1px rgba(0, 0, 0, 0.5), inset 0px 0.5px 1px #FFFFFF;
  filter: drop-shadow(0px 0px 20px rgba(0, 0, 0, 0.15)) drop-shadow(0px 25px 30px rgba(0, 0, 0, 0.35));
  border-radius: 10px;
  border-color: #FFFFFF;

  display: grid;
  grid-template-columns: 234px 566px;

  user-select: none;
`

export const FinderArea = styled.div`
  height: 100%;
  background: var(--surface);
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.15);
  border-radius: 0px 10px 10px 0px;
`

export const FinderContent = styled.div`
  max-height: 560px;
  height: max-content;
  border-radius: 0px 0px 10px 0px;
  display: flex;
  flex-wrap: wrap;
  overflow-y: scroll;
`

export const FinderSide = styled.div`
  width: 234px;
  background: var(--sidebar);
  backdrop-filter: blur(80px);
  border-radius: 10px 0px 0px 10px;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
`

export const FinderSideList = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding-bottom: 12px;
`

export const FinderEmpty = styled.div`
  width: 100%;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: sfPro, -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 13px;
  color: var(--text-secondary);
`

export const FinderCloseBar = styled.div`
  top: 0px;
  left: 0px; 
  width: 100%;
  height: 15px;
  margin-top: 20px;
  margin-left: 20px;
  display: grid;
  grid-template-columns: 15px 15px 15px;
  gap: 8px;
  cursor: grab;
  touch-action: none;

  :active {
    cursor: grabbing;
  }

  :hover > div > img {
      visibility: visible; 
  }
`

interface ButtonCloseProps {
  color: string;
}

export const FinderCircle = styled.div<ButtonCloseProps>`
  height: 12px;
  width: 12px;
  background: ${props =>
    props.color === "red" ? theme.color.red :
      props.color === "green" ? theme.color.green :
        props.color === "orange" ? theme.color.orange :
          props.color === "purple" ? theme.color.purple :
            props.color === "blue" ? theme.color.blue :
              theme.color.yellow} ;
  border: 0.5px solid rgba(0, 0, 0, 0.12);
  box-sizing: border-box;
  border-radius: 50px;
  display: flex;
  justify-content: center;
  align-items: center;  

  :hover > img {
      visibility: visible; 
  }
  
`

export const FinderGroupFolders = styled.div`
  width: max-content;
  min-height: 10px;
  height: max-content;
  display: flex;
  text-align: start;
  flex-direction: column;
  margin-left: 20px;
  margin-top: 10px;
`

export const FinderLabelGroupFolders = styled.label`
  font-family: sfPro;
  font-style: normal;
  font-weight: bold;
  font-size: 11px;
  line-height: 13px;
  display: flex;
  align-items: flex-end;
  font-feature-settings: 'zero' on;
  color: var(--text-secondary);
  margin-bottom: 2px;
`


export const FinderGroupLine = styled.div<prosFinderGroupLine>`
  display: flex;
  flex-direction: row;
  align-items: center;
  column-gap: 8px;
  border-radius: 7px;
  width: 170px;
  padding: 0px 10px 0px 10px;
  background-color: ${props => props.selected ? "var(--selected)" : "none"};
  cursor: pointer;

`

export const FinderLabelGroup = styled.label`
  font-family: sfPro;
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  line-height: 17px;
  letter-spacing: 0.08px;
  color: var(--text);
  margin-top: 6px;
  margin-bottom: 6px;
  cursor: pointer;
`

export const FinderIconLabelGroup = styled.img`
  height: 16px;
  width: 16px;
  cursor: pointer;
`
export const FinderIconButtonCircle = styled.img`
  height: 10px;
  width: 10px;
  visibility: hidden; 
`