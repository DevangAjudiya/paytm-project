
import DesNevbar from "../lib/DesNevbar";
import Balance from "./Balance";
import User from "./User";
import BalanceProvider from "./BalanceProvider";
export default function Userdesk() {
  return (
    <>
      <DesNevbar />
      <BalanceProvider>
        <Balance />
        <User />
      </BalanceProvider>
    </>
  );
}
