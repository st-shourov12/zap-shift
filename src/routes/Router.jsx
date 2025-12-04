import React from 'react';
import { createBrowserRouter } from 'react-router';
import RootLayout from '../LayOut/RootLayout';
import Home from '../Pages/Home/Home';
import Coverage from '../Pages/Coverage/Coverage';
import AuthLayout from '../LayOut/AuthLayout';
import Login from '../Pages/Auth/Login';
import Register from '../Pages/Auth/Register';
import PrivateRoute from './PrivateRoute';
import Rider from '../Pages/Rider/Rider';
import SendPercel from '../Pages/SendPercel/SendPercel';
import DashBoardLayout from '../LayOut/DashBoardLayout';
import Myparcels from '../Pages/Dashboard/MyParcels/Myparcels';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout ,
    children: [
        {
            index : true ,
            Component : Home,
        },
        {
          path : 'rider',
          element : <PrivateRoute><Rider /></PrivateRoute>
        },
        {
          path : 'send-percel',
          element : <PrivateRoute><SendPercel /></PrivateRoute>,
          loader : () => fetch('/serviceCenters.json').then(r=>r.json())
        },
        {
            path:'coverage',
            Component: Coverage,
            loader : () => fetch('/serviceCenters.json').then(r=>r.json())
        }
        

    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'Login'
      },
    ]
  },
  {
    path: 'dashboard' ,
    element : <PrivateRoute><DashBoardLayout /></PrivateRoute>,
    children: [
      {
        path: 'my-parcels',
        Component: Myparcels

      }
    ]
  }
]);