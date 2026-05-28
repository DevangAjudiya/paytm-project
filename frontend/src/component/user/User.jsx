import { useEffect, useState, useContext } from "react"
import { BalanceContext } from "./BalanceProvider";
export default function Users() {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [dpop, setDpop] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch(`http://localhost:8080/api/v1/user/bulk?filter=${searchTerm}`, {
                    method: "GET",
                    headers: {
                        "Authorization": localStorage.getItem("token")
                    }
                });
                if (!res.ok) throw new Error("Failed to fetch users");
                const resData = await res.json();
                setUsers(resData.user);
            } catch (error) {
                console.error("Error fetching users:", error);
            }
        };
        fetchUsers();
    }, [searchTerm]);

    return (
        <>
            <div className="font-bold mt-6 text-lg">Users</div>
            <div className="my-2">
                <input
                    type="text"
                    placeholder="Search users..."
                    className="w-full px-2 py-1 border rounded border-slate-200"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div>
                {users.map(user => (
                    <User key={user._id} user={user} dpop={dpop} setDpop={setDpop} />
                ))}
            </div>
        </>
    );
}

function User({ user, dpop, setDpop }) {

    return (
        <>
            <div className="flex justify-between">
                <div className="flex">
                    <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
                        <div className="flex flex-col justify-center h-full text-xl">
                            {user.firstName?.[0]}
                        </div>
                    </div>
                    <div className="flex flex-col justify-center h-full">
                        <div>{user.firstName} {user.lastName}</div>
                    </div>
                </div>
                <div className="flex flex-col justify-center h-full">
                    <button onClick={() => setDpop(user._id)} className="px-2 py-1 bg-green-500 text-white rounded">Pay</button>
                </div>
            </div>
            {
                dpop === user._id && <Paybox user={user} setDpop={setDpop} />
            }
        </>
    );
}

function Paybox({ user, setDpop }) {
    const [amount, setAmount] = useState("");
    const { setbalance } = useContext(BalanceContext);

    const handalpay = async (userid) => {
        const respons = await fetch("http://localhost:8080/api/v1/account/transfer", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",     
                "authorization": localStorage.getItem("token")
            },
            body: JSON.stringify({
                amount: amount,
                toid: userid
            })
        })
        if (!respons.ok) {
            alert("Transaction failed")
        } else {
            alert("Transaction has been completed")
            setbalance(prev => prev - Number(amount))
            setDpop(null)
        }


    }
    return (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-4 rounded">
                <div className="font-bold mb-2">Pay {user.firstName} {user.lastName}</div>
                <input
                    onChange={(e) => setAmount(e.target.value)}
                    type="number" placeholder="Amount" className="w-full px-2 py-1 border rounded border-slate-200 mb-2" />
                <button
                    onClick={() => handalpay(user._id)}
                    className="w-full px-2 py-1 bg-green-500 text-white rounded">Confirm</button>
                <button className="w-full px-2 py-1 bg-red-500 text-white rounded" onClick={() => setDpop(null)}>cancel</button>
            </div>
        </div>
    );
}
