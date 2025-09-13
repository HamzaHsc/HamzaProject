import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  feedback: [],
  currentFeedback: null,
  loading: false,
  error: null,
};

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    // Add reducers here when implementing feedback functionality
  },
});

export default feedbackSlice.reducer; 