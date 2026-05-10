import{ useState } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    setSubmittedMessage(message);
  };

  return (
    <div className="container">
      {/* Hero Section */}
      <header className="hero">
        <h1>Happy Mother's Day, Mom! ❤️</h1>
        <p>A digital space dedicated to the woman who does it all.</p>
      </header>

      {/* Message Section */}
      <section className="message-box">
        <h2>Write a Message</h2>
        {!submittedMessage ? (
          <form onSubmit={handleSend}>
            <textarea 
              placeholder="Tell her how much she means to you..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit">Seal with a Kiss 💋</button>
          </form>
        ) : (
          <div className="envelope">
            <h3>From my heart:</h3>
            <p className="typed-message">{submittedMessage}</p>
            <button onClick={() => setSubmittedMessage("")}>Edit Message</button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer>
        <p>Made with love in React</p>
      </footer>
    </div>
  );
}

export default App;