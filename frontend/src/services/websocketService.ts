import { WSMessage, WSResponse } from '../utils/types';

export class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private messageListeners: Set<(message: WSResponse) => void> = new Set();

  constructor(url: string = import.meta.env.VITE_WS_URL) {
    this.url = url;
  }

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
          console.log('WebSocket connected  websocket.ts:21 - websocketService.ts:21');
          this.reconnectAttempts = 0;
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data) as WSResponse;
            console.log('WS message:  websocket.ts:29 - websocketService.ts:29', data);
            this.messageListeners.forEach(listener => listener(data));
          } catch (e) {
            console.error('Failed to parse WS message:  websocket.ts:32 - websocketService.ts:32', e);
          }
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:  websocket.ts:37 - websocketService.ts:37', error);
          reject(error);
        };

        this.ws.onclose = () => {
          console.log('WebSocket disconnected  websocket.ts:42 - websocketService.ts:42');
          this.attemptReconnect();
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...  websocket.ts:54 - websocketService.ts:54`);
      setTimeout(() => this.connect().catch(console.error), this.reconnectDelay);
    } else {
      console.error('Max reconnect attempts reached  websocket.ts:57 - websocketService.ts:57');
    }
  }

  send(message: WSMessage) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket not connected  websocket.ts:65 - websocketService.ts:65');
    }
  }

  subscribe(listener: (message: WSResponse) => void) {
    this.messageListeners.add(listener);
    return () => this.messageListeners.delete(listener);
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  isConnected(): boolean {
    return this.ws !== null && this.ws.readyState === WebSocket.OPEN;
  }
}

export const wsService = new WebSocketService();