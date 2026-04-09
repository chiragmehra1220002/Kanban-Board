import "./App.css";
// import PromoteUser from "./components/PromoteUser";
import Navbar from "./components/Navbar";
import MainBox from "./components/MainBox";
import KanbanBoard from "./components/KanbanBoard";

import UserCard from "./components/UserCard";
import { useState } from "react";

function App() {
  // const [users, setUsers] = useState([
  //   { id: 1, name: "Chirag", role: "Frontend Dev" },
  //   { id: 2, name: "Aman", role: "Backend Dev" },
  //   { id: 3, name: "Riya", role: "UI Designer" },
  // ]);
  // const promoteUser = (name) => {
  //   console.log(name + " promoted 🚀");
  // };

  return (
    <>
      {/* {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          role={user.role}
          onPromote={promoteUser}
          users={users}
          setUsers={setUsers}
        />
      ))} */}
      <Navbar />
      <MainBox />
      <KanbanBoard />
    </>
  );
}

export default App;
