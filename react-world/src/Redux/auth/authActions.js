import {
  USER_LOGIN_REQUEST,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT,
  USER_REGISTER_REQUEST,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
  USER_PROFILE_REQUEST,
  USER_PROFILE_SUCCESS,
  USER_PROFILE_FAIL,

} from './authConstants';

// Login Action (Thunk)
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: USER_LOGIN_REQUEST });
    const response = await fetch('https://localhost:7005/api/Student/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) throw new Error('Login failed');
    const data = await response.json();
    dispatch({ type: USER_LOGIN_SUCCESS, payload: data });
    return data;
  } catch (error) {
    dispatch({ type: USER_LOGIN_FAIL, payload: error.message });
    throw error;
  }
};

// Register Action (Thunk)
export const register = (userData) => async (dispatch) => {
  console.log("Registering user with data:", userData);
  try {
    dispatch({ type: USER_REGISTER_REQUEST });
    const response = await fetch('https://localhost:7005/api/Student/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Registration failed');
    const data = await response.json();
    dispatch({ type: USER_REGISTER_SUCCESS, payload: data });
    return data;
  } catch (error) {
    dispatch({ type: USER_REGISTER_FAIL, payload: error.message });
    throw error;
  }
};
//UserProfile Action (Thunk)
export const getUserProfile = () => async (dispatch) => {
  try {
    dispatch({ type: USER_PROFILE_REQUEST });

    const token = localStorage.getItem('token'); // or from Redux state

    const response = await fetch('https://localhost:7005/api/student/profile', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('Failed to fetch profile');

    const profileData = await response.json();
    dispatch({ type: USER_PROFILE_SUCCESS, payload: profileData });
  } catch (error) {
    dispatch({ type: USER_PROFILE_FAIL, payload: error.message });
  }
};
//logout
export const logout = () => async(dispatch) => {
  localStorage.removeItem("token"); // Clear JWT
  dispatch({ type: USER_LOGOUT });  // Reset Redux state
};
