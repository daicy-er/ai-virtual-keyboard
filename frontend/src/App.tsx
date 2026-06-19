import { useEffect, useState } from 'react';
import Dashboard from './pages/Dashboard';

function App() {
  const [wsStatus, setWsStatus] = useState('Connecting...');

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws');

    ws.onopen = () => {
      console.log('✅ WebSocket Connected!');
      setWsStatus('Connected');
    };

    ws.onerror = () => {
      console.log('❌ WebSocket Error');
      setWsStatus('Error');
    };

    ws.onclose = () => {
      console.log('⚠️ WebSocket Closed');
      setWsStatus('Disconnected');
    };

    return () => ws.close();
  }, []);

  return (
    <div className="min-h-screen bg-black relative">
      {/* Status Indicator */}
      <div className="fixed top-4 right-4 z-50 px-4 py-2 rounded-full text-sm font-bold border-2" 
        style={{
          borderColor: wsStatus === 'Connected' ? '#00f0ff' : '#ff006e',
          color: wsStatus === 'Connected' ? '#00f0ff' : '#ff006e',
          background: 'rgba(0,0,0,0.8)'
        }}>
        {wsStatus}
      </div>

      <Dashboard />
    </div>
  );
}

export default App;