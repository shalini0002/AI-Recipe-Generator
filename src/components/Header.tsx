export default function Header() {
  return (
    <header className="text-center mb-12">
      <div className="mb-6">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
          AI Recipe Generator
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Transform your ingredients into delicious recipes with the power of AI. 
          Simply describe what you want to cook, and we&apos;ll create a personalized recipe for you.
        </p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span>Quick & Easy</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span>AI-Powered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
          <span>Personalized</span>
        </div>
      </div>
    </header>
  );
} 