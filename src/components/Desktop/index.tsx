import React from "react";
import { useDispatch } from "react-redux";
import { decrement, focusWindow } from "../../store/store";
import { propsFinderTyped } from "../../store/types";
import { Finder } from "../Finder";
import { SystemWindow } from "../SystemWindows";
import {
  Container,
} from './styles';

const Desktop: React.FC<propsFinderTyped> = ({ finders }) => {
  const dispatch = useDispatch();

  return (
    <Container>
      {finders.map((item) => {
        if (!item.active) {
          return null;
        }
        const onFocus = () => dispatch(focusWindow(item.id));
        const onClose = () => dispatch(decrement(item.id));
        if (item.kind === "finder") {
          return (
            <Finder
              key={item.id}
              id={item.id}
              left={(item.id + 1) * 20}
              top={(item.id + 1) * 50}
              zIndex={item.z}
              onFocus={onFocus}
            />
          );
        }
        return (
          <SystemWindow
            key={item.id}
            item={item}
            onClose={onClose}
            onFocus={onFocus}
          />
        );
      })}
    </Container>
  );
};



export { Desktop };
