import { createContext, useMemo, useState } from "react";

export const ThemeContext = createContext({
  mode: "light",
  toggle: () => {},
});

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");

  const value = useMemo(
    () => ({
      mode,
      toggle: () =>
        setMode(current => (current === "light" ? "dark" : "light")),
    }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}