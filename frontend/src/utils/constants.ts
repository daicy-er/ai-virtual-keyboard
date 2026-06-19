export const KEYBOARD_LAYOUT = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export const KEYBOARD_SPECIAL_KEYS = [
  { id: 'space', label: 'Space', width: 4 },
  { id: 'enter', label: 'Enter', width: 2 },
  { id: 'backspace', label: 'Backspace', width: 2 },
  { id: 'shift', label: 'Shift', width: 1.5 },
  { id: 'caps', label: 'Caps', width: 1.5 },
];

export const HAND_TRACKING_CONFIG = {
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.7,
  debounceMs: 300,
  pinchDistanceThreshold: 30,
  cursorSmoothingFactor: 0.7,
};

export const EYE_TRACKING_CONFIG = {
  minFaceDetectionConfidence: 0.7,
  minFaceTrackingConfidence: 0.5,
  dwellTimeMs: 1200,
  gazeConfidenceThreshold: 0.5,
  calibrationPoints: 5,
  gazeSmoothing: 0.7,
};

export const API_ENDPOINTS = {
  HEALTH: '/health',
  SUGGESTIONS: '/api/suggestions',
};

export const WS_MESSAGE_TYPES = {
  KEYSTROKE: 'keystroke',
  CURSOR_UPDATE: 'cursor_update',
  SUGGESTION_REQUEST: 'suggestion_request',
  ANALYTICS: 'analytics',
};