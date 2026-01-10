import { useState, useEffect } from 'react';

const RALPH_QUOTES = [
  "I'm helping!",
  "Me fail English? That's unpossible!",
  "Hi, Super Nintendo Chalmers!",
  "I bent my Wookiee.",
  "My cat's breath smells like cat food.",
  "I found a moonrock in my nose!",
  "I'm learnding!",
  "Go banana!",
  "Tastes like burning.",
  "When I grow up, I want to be a principal or a caterpillar.",
  "The doctor said I wouldn't have so many nosebleeds if I kept my finger outta there.",
  "That's where I saw the Leprechaun. He tells me to burn things!",
  "I picked the bad one.",
  "I sleep in a drawer!",
  "My knob tastes funny.",
  "I dress myself!",
  "Slow down, Bart! My legs don't know how to be as long as yours.",
  "I heard your dad went into a restaurant and ate everything in the restaurant and they had to close the restaurant.",
  "What's a battle?",
  "I'm Idaho!",
  "It tastes like Grandma!",
  "I glued my head to my shoulder.",
];

const TRADING_RALPH_QUOTES = [
  "I'm investing!",
  "My portfolio tastes like burning.",
  "I bought the red line because it was going down!",
  "The stonks told me to HODL!",
  "I diversified into crayons.",
  "My financial advisor is a leprechaun!",
  "When I grow up, I want to be a hedge fund or a butterfly.",
  "I found a Bitcoin in my nose!",
  "Me fail trading? That's unpossible!",
  "The chart is wiggling like a worm!",
  "I'm learnding about derivatives!",
  "Go banana... futures!",
];

interface RalphWiggumProps {
  className?: string;
  tradingMode?: boolean;
}

export function RalphWiggum({ className = '', tradingMode = false }: RalphWiggumProps) {
  const quotes = tradingMode
    ? [...TRADING_RALPH_QUOTES, ...RALPH_QUOTES]
    : RALPH_QUOTES;

  const [currentQuote, setCurrentQuote] = useState(() =>
    quotes[Math.floor(Math.random() * quotes.length)]
  );
  const [isWiggling, setIsWiggling] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsWiggling(true);
      setTimeout(() => {
        setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
        setIsWiggling(false);
      }, 300);
    }, 15000); // New quote every 15 seconds

    return () => clearInterval(interval);
  }, [quotes]);

  const handleClick = () => {
    setIsWiggling(true);
    setTimeout(() => {
      setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
      setIsWiggling(false);
    }, 300);
  };

  return (
    <div
      className={`ralph-wiggum-container ${className}`}
      onClick={handleClick}
      title="Click for more Ralph wisdom!"
    >
      <div className={`ralph-avatar ${isWiggling ? 'wiggling' : ''}`}>
        <span role="img" aria-label="Ralph Wiggum">👦</span>
      </div>
      <div className={`ralph-speech-bubble ${isWiggling ? 'fade-out' : 'fade-in'}`}>
        <span className="ralph-quote">"{currentQuote}"</span>
        <span className="ralph-attribution">- Ralph Wiggum</span>
      </div>
    </div>
  );
}

// A smaller inline version for the status bar
export function RalphWiggumMini({ tradingMode = true }: { tradingMode?: boolean }) {
  const quotes = tradingMode
    ? [...TRADING_RALPH_QUOTES, ...RALPH_QUOTES]
    : RALPH_QUOTES;

  const [currentQuote, setCurrentQuote] = useState(() =>
    quotes[Math.floor(Math.random() * quotes.length)]
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, 20000);
    return () => clearInterval(interval);
  }, [quotes]);

  return (
    <span
      className="ralph-mini cursor-pointer hover:text-yellow-600 transition-colors"
      onClick={() => setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)])}
      title="Click for more Ralph wisdom!"
    >
      <span className="ralph-mini-avatar">👦</span>
      <span className="ralph-mini-quote italic">"{currentQuote}"</span>
    </span>
  );
}

export default RalphWiggum;
