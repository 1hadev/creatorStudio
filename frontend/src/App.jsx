import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [health, setHealth] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [msgRes, healthRes] = await Promise.all([
          fetch("/api/message"),
          fetch("/api/health"),
        ]);

        const msgData = await msgRes.json();
        const healthData = await healthRes.json();

        setMessage(msgData.message);
        setHealth(healthData.status);
      } catch {
        setMessage("Could not reach the backend. Is it running on port 4567?");
        setHealth("error");
      }
    }

    fetchData();
  }, []);

  return (
    <main className="app">
      <h1>React + Flask</h1>
      <p className="message">{message}</p>
      {health && (
        <p className="health">
          Backend status:{" "}
          <span data-status={health === "error" ? "error" : undefined}>
            {health}
          </span>
        </p>
      )}
    </main>
  );
}

export default App;
