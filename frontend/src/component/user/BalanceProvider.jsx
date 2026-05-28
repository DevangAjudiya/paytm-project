import {createContext,useState} from "react";

export const BalanceContext = createContext();

const BalanceProvider = ({ children }) => {
  const [balance, setbalance] = useState(0);
  return (
    <BalanceContext.Provider value={{ balance, setbalance }}>
      {children}
    </BalanceContext.Provider>
  );
};
export default BalanceProvider