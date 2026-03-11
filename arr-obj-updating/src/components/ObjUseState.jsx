import React, { useState } from "react";

const ObjUseState = () => {
  const [user, setUser] = useState({
    name: "Shivam",
    age: 22,
    city: "Delhi",
    profession: "Student",
    isActive: true,
  });

  //   console.log(user.age);
  //   console.log(user.isActive);
  console.log(user);
  return (
    <>
      <ul>
        <li>{user.name}</li>
        <li>{user.age}</li>
        <li>{user.city}</li>
        <li>{user.profession}</li>
        <li>{user.country}</li>
        {/* <li>{user.isActive}</li> */}
      </ul>

      <button
        onClick={() =>
          setUser((prev) => {
            return { ...prev, age: 234 };
          })
        }
      >
        Update age
      </button>

      <button
        onClick={() =>
          setUser((prev) => {
            const ud = { ...prev };
            ud.city = "Mumbai";
            return ud;
          })
        }
      >
        Add city
      </button>

      <button
        onClick={() => setUser((prev) => ((prev.city = "Pune"), { ...prev }))}
      >
        Add city Pune 2method
      </button>

      <button
        onClick={() => setUser((prev) => ({ ...prev, city: "hydrabad" }))}
      >
        Add Hydrabad
      </button>

      <button
        onClick={() =>
          setUser((prev) => ({
            ...prev,
            isActive: prev.isActive ? false : true,
          }))
        }
      >
        Toggle
      </button>

      <button
        onClick={() => setUser((prev) => ({ ...prev, country: "India" }))}
      >
        Add Country
      </button>

      <button onClick={() => setUser((prev) => ({ ...prev, city: "" }))}>
        Delete city property
      </button>

      <button
        onClick={() =>
          setUser((prev) => ({
            ...prev,
            name: "Shiva",
            profession: "Developer",
          }))
        }
      >
        multi field
      </button>

      <button
        onClick={() =>
          setUser({
            name: "Shivam",
            age: 22,
            city: "Delhi",
            profession: "Student",
            isActive: true,
          })
        }
      >
        intial Value
      </button>
    </>
  );
};

export default ObjUseState;
