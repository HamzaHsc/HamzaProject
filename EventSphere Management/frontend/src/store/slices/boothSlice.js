import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  booths: [],
  currentBooth: null,
  loading: false,
  error: null,
};

const boothSlice = createSlice({
  name: 'booths',
  initialState,
  reducers: {
    // Add reducers here when implementing booth functionality
  },
});

export default boothSlice.reducer; 