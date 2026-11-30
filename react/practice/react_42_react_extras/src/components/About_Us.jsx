import { useState } from "react";



const About_Us = () => {
  const [todosList, settodosList] = useState([]);
  return (
    <>
      <button onClick={() => import("../data.js").then((module) => settodosList(module.todos))}>Load Data</button>
      <h1 className="text-4xl font-bold text-center">About Us</h1>
      <ul>
        {todosList.map((todo) => (
          <li key={todo.id} className="text-lg font-semibold">
            {todo.title}
          </li>
        ))}
      </ul>
    </>
  );
};

export default About_Us;