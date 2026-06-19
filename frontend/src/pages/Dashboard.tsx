export default function Dashboard() {
  return (
    <div className="min-h-screen bg-pink overflow-hidden relative flex items-center justify-center">
      {/* Neon glow background */}
      <div className="fixed inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-cyan/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-neon-purple/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-7xl md:text-8xl font-black mb-6">
            <span className="text-neon-cyan">AI</span>
            {' '}
            <span className="text-neon-purple">KEYBOARD</span>
          </h1>
          <p className="text-2xl text-gray-400 font-light tracking-wider">
            CHOOSE YOUR MODE
          </p>
        </div>

        {/* Main Battle - Hand vs Eye */}
        <div className="grid grid-cols-3 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Hand Tracking */}
          <div className="group">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-neon-cyan blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-300 rounded-full"></div>
              <div className="relative text-9xl text-center">✋</div>
            </div>
            
            <div className="text-center mb-8">
              <h2 className="text-4xl font-black mb-3 text-neon-cyan">HAND</h2>
              <h3 className="text-2xl font-bold text-neon-cyan/80 mb-4">TRACKING</h3>
              <p className="text-gray-400 text-lg mb-6">
                Point & Tap in Real-Time
              </p>
            </div>

            <button className="w-full bg-neon-cyan text-black font-black text-xl py-5 rounded-xl hover:shadow-2xl hover:shadow-neon-cyan/80 transition-all duration-300 transform hover:scale-105 border-2 border-neon-cyan">
              ▶▶ LAUNCH ◀◀
            </button>

            <div className="mt-6 space-y-2 text-center text-sm text-gray-400">
            </div>
          </div>

          {/* VS Divider */}
          <div className="flex flex-col items-center">
            <div className="text-5xl font-black text-gray-600 mb-4">VS</div>
            <div className="w-1 h-64 bg-gradient-to-b from-neon-cyan to-neon-purple rounded-full blur-sm"></div>
          </div>

          {/* Eye Tracking */}
          <div className="group">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-neon-purple blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-300 rounded-full"></div>
              <div className="relative text-9xl text-center">👁️</div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-4xl font-black mb-3 text-neon-purple">EYE</h2>
              <h3 className="text-2xl font-bold text-neon-purple/80 mb-4">TRACKING</h3>
              <p className="text-gray-400 text-lg mb-6">
                Look & Dwell to Select
              </p>
            </div>

            <button className="w-full bg-neon-pink text-black font-black text-xl py-5 rounded-xl hover:shadow-2xl hover:shadow-neon-purple/80 transition-all duration-300 transform hover:scale-105 border-2 border-neon-purple">
              ▶▶ LAUNCH ◀◀
            </button>

            <div className="mt-6 space-y-2 text-center text-sm text-gray-400">
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 text-sm">
            Powered by MediaPipe • Groq AI • Real-time Processing
          </p>
        </div>
      </div>
    </div>
  );
}
