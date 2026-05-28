import { useEffect, useContext } from "react";
import { BalanceContext } from "./BalanceProvider";
export default function Balance() {
  const { balance, setbalance } = useContext(BalanceContext);
 
  const fetchBalance = async () => {
    try {
      const res = await fetch(
        "http://localhost:8080/api/v1/account/totalbalance",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: localStorage.getItem("token"),
          },
        },
      );

      if (!res.ok) throw new Error("Failed to fetch");

      const resData = await res.json();
      setbalance(resData.totalbalance);
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };

  useEffect(() => {
    fetchBalance();
  }, []);

  return (
    <>
      <div className="flex  items-center text-2xl font-bold h-20 bg-gray-300">
        <span>
          <p>total amount = </p>
        </span>
        <span>{balance !== null ? balance : "Loading .."}</span>
      </div>
    </>
  );
}
