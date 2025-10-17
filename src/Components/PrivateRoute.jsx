import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
  const { user } = use(AuthContext);
  const { loading } = use(AuthContext);

  if (loading) {
    return (
      <h3 className="text-2xl text-center font-semibold text-slate-500">
        Loading...
      </h3>
    );
  }

  if (user) {
    return children;
  } else {
    return <Navigate to="/login"></Navigate>;
  }
};

export default PrivateRoute;
