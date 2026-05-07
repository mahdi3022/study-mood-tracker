import { useState } from "react";
import Button from "./components/Button";
import Statistics from "./components/Statistics";
import "./App.css";

function App() {
  const [focused, setFocused] = useState(0);
  const [tired, setTired] = useState(0);
  const [confused, setConfused] = useState(0);

  const total = focused + tired + confused;

  return (
    <div className="app">
      <h1>Student Study Mood Tracker</h1>

      <p>How do you feel while studying today?</p>

      <div>
        <Button
          handleClick={() => setFocused(focused + 1)}
          text="Focused"
        />

        <Button
          handleClick={() => setTired(tired + 1)}
          text="Tired"
        />

        <Button
          handleClick={() => setConfused(confused + 1)}
          text="Confused"
        />
      </div>

      <Statistics
        focused={focused}
        tired={tired}
        confused={confused}
        total={total}
      />
    </div>
  );
}

export default App;