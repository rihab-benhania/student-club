import { createSlice } from '@reduxjs/toolkit';

// Restauration de la session : au rechargement de la page,
// on relit l'utilisateur et le token enregistrés dans localStorage
const savedUser = localStorage.getItem('user');
const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: localStorage.getItem('token') || null
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Appelée après register ou login réussi
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    },
    // Après modification du profil : on met à jour le nom et l'email
    // (le token ne change pas)
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    // Déconnexion : on vide le store et le localStorage
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }
});

export const { loginSuccess, updateProfile, logout } = authSlice.actions;
export default authSlice.reducer;
