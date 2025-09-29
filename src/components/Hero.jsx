import React from 'react'

export default function Hero({ title }) {
  const words = ["Quick", "Fast", "Speedy"];
  const [currentWord, setCurrentWord] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 px-4">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="inline-block min-w-[120px] text-yellow-300">
            {words[currentWord]}
          </span> 
          delivery service in dhaka.
        </h1>
        {title && (
          <p className="text-xl md:text-2xl mt-4 opacity-90">
            {title}
          </p>
        )}
      </div>
    </section>
  );
}