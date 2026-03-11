import React, { useState } from "react";

const ArrUseState = () => {
  const [user, setUser] = useState([10, 20, 30, 40, 50]);
  console.log(user);
  return (
    <div>
      {/* <h3>{user.map((val) => val + " ")}</h3> */}
      <h3>{user.join(" ")}</h3>
      <button onClick={() => setUser([...user, 60])}>Add End</button>

      <button onClick={() => setUser((prev) => [5, ...prev])}>
        Add at Beginning
      </button>

      <button onClick={() => setUser((prev) => prev.slice(0, prev.length - 1))}>
        remove last element
      </button>

      <button onClick={() => setUser(prev => prev.slice(1))}>Remove first Element</button>

      <button onClick={() => setUser(prev => prev.map(ele => ele === 30 ? 35 : ele))}>Update element</button>

      <button onClick={() => setUser(prev => prev.filter(ele => ele !== 40))}>Remove 40</button>

      <button onClick={() => setUser(prev => prev.map(ele => ele*2))}>Double Value</button>
    </div>
  );
};

export default ArrUseState;
