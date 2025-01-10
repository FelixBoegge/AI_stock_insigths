import React, { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResponse('AI response will appear here...');
  };

  return (
    <div className="flex items-center justify-center min-h-full py-12 px-6 bg-gray-100 w-full">
      <div className="max-w-5xl w-full bg-white p-8 rounded-xl shadow-lg">
        <header className="text-center">
          <h1 className="text-4xl font-bold mb-2">AI Stock Insights</h1>
          <p className="text-gray-600">Ask anything about stocks and get AI-powered insights.</p>
        </header>
        <main className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about stock analysis, market trends, or specific companies..."
              rows={4}
              className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-primary text-white py-1 px-2 text-sm rounded-lg hover:bg-primary-dark w-32"
            >
              Get Insights
            </button>
          </form>
          {response && (
            <div className="mt-6 bg-gray-100 p-4 rounded-lg">
              <h2 className="text-xl font-bold mb-2">AI Response:</h2>
              <p>{response}</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
