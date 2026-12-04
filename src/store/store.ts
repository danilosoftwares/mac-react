import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { finderTyped, PowerMode, WindowKind } from "./types";

const initialState: finderTyped[] = [];

const nextId = (state: finderTyped[]) => state.reduce((max, item) => Math.max(max, item.id), -1) + 1;

const nextZ = (state: finderTyped[]) => state.reduce((max, item) => Math.max(max, item.z || 0), 0) + 1;

const pushWindow = (state: finderTyped[], kind: WindowKind, power?: PowerMode) => {
  const z = nextZ(state);
  if (kind !== "finder") {
    const existing = state.find((item) => item.active && item.kind === kind);
    if (existing) {
      existing.z = z;
      if (power) {
        existing.power = power;
      }
      return;
    }
  }
  state.push({ id: nextId(state), active: true, kind, z, power });
};

const counterSlice = createSlice({
  name: 'counter',
  initialState: initialState,
  reducers: {
    increment: (state) => {
      pushWindow(state, "finder");
    },
    openWindow: (state, action: PayloadAction<{ kind: WindowKind; power?: PowerMode }>) => {
      pushWindow(state, action.payload.kind, action.payload.power);
    },
    decrement: (state, action: PayloadAction<number>) => {
      const removeIndex = state.findIndex((item) => item.id === action.payload);
      if (removeIndex >= 0) {
        state[removeIndex].active = false;
      }
    },
    closeFront: (state) => {
      let top: finderTyped | undefined;
      state.forEach((item) => {
        if (!item.active) {
          return;
        }
        if (!top || item.z >= top.z) {
          top = item;
        }
      });
      if (top) {
        top.active = false;
      }
    },
    focusWindow: (state, action: PayloadAction<number>) => {
      const item = state.find((windowItem) => windowItem.id === action.payload);
      if (item && item.active) {
        item.z = nextZ(state);
      }
    },
    closeKind: (state, action: PayloadAction<WindowKind>) => {
      state.forEach((item) => {
        if (item.active && item.kind === action.payload) {
          item.active = false;
        }
      });
    },
  },
})

export const { increment, openWindow, decrement, closeFront, focusWindow, closeKind } = counterSlice.actions
export default counterSlice.reducer
