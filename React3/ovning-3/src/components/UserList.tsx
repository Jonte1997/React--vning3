import { useEffect, useState } from "react";
type User = {
  id: number;
  name: string;
  email: string;
};

function UserList() {
  const [users, setUsers] = useState<User[]>([]); 
  const [count, setCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
  async function fetchUsers() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!response.ok) {
        throw new Error("Kunde inte hämta användare.");
      }

      const data = await response.json();

      setUsers (data.slice(0, count))
    } catch (err) {
        setError("Det här är ett felmeddelande");
     
    } finally {
      setLoading(false);
    }
  }

  fetchUsers();
}, [count]);
  
const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div>
      <h2>Användare</h2>

      <label htmlFor="user-count">Välj antal användare: </label>
      <select
        id="user-count"
        value={count}
        onChange={(event) => {
            const value = event.target.value;
            setCount(Number(value));
          
        }}
      >
        <option value={3}>3 användare</option>
        <option value={5}>5 användare</option>
        <option value={10}>10 användare</option>
      </select>
        {loading && <p>Laddar...</p>}
        {error && <p>{error}</p>}

      <input
        type="text"
        placeholder="Sök på namn"
        value={search}
        onChange={(event) => {
            setSearch(event.target.value);
        }}
      />

        <ul>
            {filteredUsers.map((user) => (
            <li key={user.id}>
            <p>Namn: {user.name}</p>
            <p>Email: {user.email}</p>
            </li>
        ))}
        </ul>
    </div>
  );
}

export default UserList;