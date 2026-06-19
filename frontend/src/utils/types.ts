export type WSMessageType = 'keystroke' | 'cursor_update' | 'suggestion_request' | 'analytics';

export interface WSMessage {
  type: WSMessageType;
  payload: Record<string, any>;
  timestamp: number;
}

export interface WSResponse {
  status: 'success' | 'error';
  data?: Record<string, any>;
  message?: string;
}

export type TrackingMode = 'hand_tracking' | 'eye_tracking' | 'idle';

export interface HandLandmark {
  x: number;
  y: number;
  z: number;
  visibility?: number;
}

export interface HandLandmarks {
  landmarks: HandLandmark[];
  handedness: string;
  confidence: number;
}

export interface EyeLandmark {
  x: number;
  y: number;
  z?: number;
}

export interface GazePoint {
  x: number;
  y: number;
  confidence: number;
}

export interface AnalyticsData {
  wordsTyped: number;
  charactersTyped: number;
  typingSpeed: number;
  accuracy: number;
  sessionTime: number;
  mode: TrackingMode;
}