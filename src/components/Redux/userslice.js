import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userInfo: [],
    auth_token: null, // Add the auth_token field to the initial state
  },
  reducers: {
    setUserInfo(state, action) {
      state.userInfo = action.payload;
      console.log(JSON.stringify(state, undefined, 2));
    },
    setAuthToken(state, action) {
      state.auth_token = action.payload;
    },
    setChat(state, action) {
      state.chat = action.payload;
    },
    forgetUserInfo(state, action) {
      state.userInfo = [];
      state.auth_token = null;
    }
    
  },
});

export const userActions = userSlice.actions;
export default userSlice.reducer;
