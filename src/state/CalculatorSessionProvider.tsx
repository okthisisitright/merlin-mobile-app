import React, { createContext, useContext, useReducer } from 'react';
import { calculatorSessionReducer, initialCalculatorSession } from './calculatorSession';
import type { CalculatorSession, SessionAction } from './calculatorSession';
const State = createContext(initialCalculatorSession);
const Started = createContext(false);
const Dispatch = createContext<React.Dispatch<SessionAction>>(() => {});
export function CalculatorSessionProvider({children}: {children: React.ReactNode}) {
  const [state, dispatch] = useReducer(calculatorSessionReducer, initialCalculatorSession);
  return <Dispatch.Provider value={dispatch}><Started.Provider value={state.started}><State.Provider value={state}>{children}</State.Provider></Started.Provider></Dispatch.Provider>;
}
export const useCalculatorSession = (): CalculatorSession => useContext(State);
export const useCalculatorDispatch = () => useContext(Dispatch);
export const useHasCalculatorSession = () => useContext(Started);
