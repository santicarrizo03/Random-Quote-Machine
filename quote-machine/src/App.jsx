import { useState, useEffect } from "react";


const quotes = [
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Do not wait to strike till the iron is hot, but make it hot by striking.", author: "William Butler Yeats" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
];

function App() {
  const [quote, setQuote] = useState({ text: "", author: "" });

  // Función que elige una cita aleatoria
  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  // Mostrar una cita al cargar la página
  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div className="app-container">
      <div id="quote-box">
        <p id="text">"{quote.text}"</p>
        <p id="author">- {quote.author}</p>

        <div className="buttons">
          <button id="new-quote" onClick={getRandomQuote}>
            New Quote
          </button>

          <a
            id="tweet-quote"
            href={`https://twitter.com/intent/tweet?text="${quote.text}" - ${quote.author}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tweet Quote
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;

