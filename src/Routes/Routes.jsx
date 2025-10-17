import { createBrowserRouter } from 'react-router';
import Home from '../Pages/Home';
import Login from '../Pages/Login';
import Signup from '../Pages/Signup';
import RootLayout from '../Layout/RootLayout';
import PrivateRoute from '../Components/PrivateRoute';
import Dashboard from '../Pages/Dashboard';
import Order from '../Pages/Order';
import Profile from '../Pages/Profile';
import LoginPrivate from '../Components/LoginPrivate';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout></RootLayout>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/login',
        element: (
          <LoginPrivate>
            <Login></Login>
          </LoginPrivate>
        ),
      },
      {
        path: '/signup',
        Component: Signup,
      },
      {
        path: '/dashboard',
        element: (
          <PrivateRoute>
            <Dashboard></Dashboard>
          </PrivateRoute>
        ),
      },
      {
        path: '/order',
        element: (
          <PrivateRoute>
            <Order></Order>
          </PrivateRoute>
        ),
      },
      {
        path: '/profile',
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
