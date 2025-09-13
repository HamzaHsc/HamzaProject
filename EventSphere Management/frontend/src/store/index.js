import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import eventReducer from './slices/eventSlice';
import boothReducer from './slices/boothSlice';
import sessionReducer from './slices/sessionSlice';
import feedbackReducer from './slices/feedbackSlice';
import messageReducer from './slices/messageSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    events: eventReducer,
    booths: boothReducer,
    sessions: sessionReducer,
    feedback: feedbackReducer,
    messages: messageReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export default store; 