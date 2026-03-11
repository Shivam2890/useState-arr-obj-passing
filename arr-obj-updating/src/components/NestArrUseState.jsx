import React, { useState } from "react";

const NestArrUseState = () => {
  const [users, setUser] = useState([
    { id: 1, name: "A", age: 20 },
    { id: 2, name: "B", age: 21 },
    { id: 3, name: "C", age: 22 },
    { id: 4, name: "D", age: 23 },
    { id: 5, name: "E", age: 24 },
  ]);
  return (
    <>
      {users.map((user) => {
        return (
          <h3 key={user.id}>
            id: {user.id} name: {user.name} age: {user.age}
          </h3>
        );
      })}

      <button
        onClick={() =>
          setUser((prev) => [
            ...prev,
            { id: prev.length + 1, name: "F", age: 24 },
          ])
        }
      >
        Add User
      </button>

      <button
        onClick={() =>
          setUser((prev) =>
            prev.map((user) => (user.id === 3 ? { ...user, age: 30 } : user)),
          )
        }
      >
        Update age
      </button>

      <button onClick={() => setUser((prev) => prev.filter((e) => e.id !== 2))}>
        Delete user id 2
      </button>

      <button
        onClick={() =>
          setUser((prev) =>
            prev.map((u) => (u.id === 4 ? { ...u, name: "Z" } : u)),
          )
        }
      >
        Change Name 4
      </button>

      <button onClick={() => setUser((prev) => prev.map(u => ({
        ...u,
        age:u.age+1
      })))}>
        Inc age by 1
      </button>
    </>
  );
};

export default NestArrUseState;
