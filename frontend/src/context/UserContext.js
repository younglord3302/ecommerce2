import React, { createContext, useContext, useReducer } from 'react';
import axios from 'axios';

const UserContext = createContext();

const userReducer = (state, action) => {
  switch (action.type) {
    case 'USER_LOGIN_REQUEST':
      return { ...state, loading: true };
    case 'USER_LOGIN_SUCCESS':
      return { loading: false, userInfo: action.payload };
    case 'USER_LOGIN_FAIL':
      return { loading: false, error: action.payload };
    case 'USER_LOGOUT':
      return {};
    case 'USER_REGISTER_REQUEST':
      return { ...state, loading: true };
    case 'USER_REGISTER_SUCCESS':
      return { loading: false, userInfo: action.payload };
    case 'USER_REGISTER_FAIL':
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, {
    userInfo: localStorage.getItem('userInfo')
      ? JSON.parse(localStorage.getItem('userInfo'))
      : null
  });

  const login = async (email, password) => {
    try {
      dispatch({ type: 'USER_LOGIN_REQUEST' });

      const config = {
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const { data } = await axios.post(
        '/api/auth/login',
        { email, password },
        config
      );

      dispatch({ type: 'USER_LOGIN_SUCCESS', payload: data });
      localStorage.setItem('userInfo', JSON.stringify(data));
    } catch (error) {
      dispatch({
        type: 'USER_LOGIN_FAIL',
        payload: error.response?.data?.message || error.message
      });
    }
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    dispatch({ type: 'USER_LOGOUT' });
  };

  const register = async (name, email, password) => {
    try {
      dispatch({ type: 'USER_REGISTER_REQUEST' });

      const config = {
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const { data } = await axios.post(
        '/api/auth/register',
        { name, email, password },
        config
      );

      dispatch({ type: 'USER_REGISTER_SUCCESS', payload: data });
      localStorage.setItem('userInfo', JSON.stringify(data));
    } catch (error) {
      dispatch({
        type: 'USER_REGISTER_FAIL',
        payload: error.response?.data?.message || error.message
      });
    }
  };

  return (
    <UserContext.Provider value={{ ...state, login, logout, register }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
