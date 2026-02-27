import { useState } from "react";
import "./index.css"

function Button() {
  const [count, setCount] = useState(1);
  const msg= "stop now";

  return (
    <div className="main">
      <p className="container">Count: {count}  {msg}</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}

export default Button;
