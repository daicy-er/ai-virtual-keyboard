import { useEffect, useCallback } from 'react';
import { WSMessage, WSResponse } from '../utils/types';
import { wsService } from '../services/websocketService';

export const useWebSocket = () => {
  useEffect(() => {
    wsService.connect().catch(error => {
      console.error('Failed to connect WebSocket: - useWebSocket.ts:8', error);
    });

    return () => {
      wsService.disconnect();
    };
  }, []);

  const send = useCallback((message: WSMessage) => {
    wsService.send(message);
  }, []);

  const subscribe = useCallback((callback: (message: WSResponse) => void) => {
    return wsService.subscribe(callback);
  }, []);

  const isConnected = useCallback(() => {
    return wsService.isConnected();
  }, []);

  return { send, subscribe, isConnected };
};