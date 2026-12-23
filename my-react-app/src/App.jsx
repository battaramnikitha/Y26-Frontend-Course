
import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} />
      <h2>{text}</h2>
    </div>
  );
}

export default App;