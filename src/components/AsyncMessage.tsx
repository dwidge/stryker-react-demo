import { useState } from "react";

const fetchMessage = (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Hello from the async world!");
    }, 1000);
  });
};

function AsyncMessage() {
  const [message, setMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    setMessage(null);
    try {
      const fetchedMsg = await fetchMessage();
      setMessage(fetchedMsg);
    } catch (error) {
      setMessage("Failed to fetch message.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        margin: "1rem",
        borderRadius: "8px",
      }}
    >
      <h2>Async Message Component</h2>
      <button onClick={handleClick} disabled={isLoading}>
        {isLoading ? "Fetching..." : "Fetch Async Message"}
      </button>
      {isLoading && <p data-testid="loading-status">Loading...</p>}
      {message && <p data-testid="async-message">{message}</p>}
    </div>
  );
}

export default AsyncMessage;
