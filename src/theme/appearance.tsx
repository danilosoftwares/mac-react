import React, { useEffect, useState } from "react";

export type Appearance = "claro" | "escuro" | "auto";

const STORAGE_KEY = "mac-react-appearance";

const isAppearance = (value: string | null): value is Appearance => {
  return value === "claro" || value === "escuro" || value === "auto";
};

export const readAppearance = (): Appearance => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isAppearance(stored) ? stored : "claro";
  } catch {
    return "claro";
  }
};

export const resolveTheme = (appearance: Appearance) => {
  if (appearance === "escuro") {
    return "dark";
  }
  if (appearance === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
};

export const applyAppearance = (appearance: Appearance) => {
  document.documentElement.dataset.theme = resolveTheme(appearance);
};

interface ThemeContextValue {
  appearance: Appearance;
  setAppearance: (appearance: Appearance) => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  appearance: "claro",
  setAppearance: () => undefined,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appearance, setAppearanceState] = useState<Appearance>(readAppearance);

  const setAppearance = (next: Appearance) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* a aparência continua valendo nesta sessão */
    }
    setAppearanceState(next);
    applyAppearance(next);
  };

  useEffect(() => {
    applyAppearance(appearance);
    if (appearance !== "auto") {
      return undefined;
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyAppearance("auto");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [appearance]);

  return (
    <ThemeContext.Provider value={{ appearance, setAppearance }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppearance = () => React.useContext(ThemeContext);
