import { useState } from 'react'

function App() {
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    // TODO: Implement API call to backend
    setResponse('AI response will appear here...')
  }

  return (
    <div className="flex-1 bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <header className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">AI Stock Insights</h1>
          <p className="text-lg text-gray-600">Ask anything about stocks and get AI-powered insights</p>
        </header>
        
        <main className="mt-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask about stock analysis, market trends, or specific companies..."
              rows={4}
              className="w-full p-4 text-lg border-2 border-gray-200 rounded-lg resize-y min-h-[150px] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <button 
              type="submit"
              className="bg-primary text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-primary-dark transition-colors transform hover:scale-[1.02] active:scale-[0.98] duration-200"
            >
              Get Insights
            </button>
          </form>

          {response && (
            <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-100">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">AI Response:</h2>
              <div className="text-lg text-gray-700 leading-relaxed">
                {response}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
