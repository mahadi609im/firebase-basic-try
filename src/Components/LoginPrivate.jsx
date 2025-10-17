import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import { Navigate } from 'react-router';

const LoginPrivate = ({ children }) => {
  const { user } = use(AuthContext);

  if (user) {
    return <Navigate to="/"></Navigate>;
  } else {
    return children;
  }
};

export default LoginPrivate;
