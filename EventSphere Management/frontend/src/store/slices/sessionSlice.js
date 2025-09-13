import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sessions: [],
  currentSession: null,
  loading: false,
  error: null,
};

const sessionSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {
    // Add reducers here when implementing session functionality
  },
});

export default sessionSlice.reducer; 