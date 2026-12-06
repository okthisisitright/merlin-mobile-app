import React, { createContext, useContext } from 'react';

const Context = createContext({
  open: () => {},
  arrive: () => {},
  close: (_id: string, done: () => void) => done(),
  hasOrigin: () => false,
});

export function ProductTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Context.Provider value={{ open: () => {}, arrive: () => {}, close: (_id, done) => done(), hasOrigin: () => false }}>{children}</Context.Provider>;
}

export const useProductTransition = () => useContext(Context);
