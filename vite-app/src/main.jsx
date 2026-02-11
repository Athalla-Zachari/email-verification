import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route, Form } from 'react-router-dom'

import App from './App.jsx'
import Register from './register.jsx'
import ForgotPassword from './forgotpassword.jsx'
import Dashboard from './dashboard.jsx'

import '@fortawesome/fontawesome-free/css/all.min.css';
import './index.css'
import { ToastContainer } from 'react-toastify';

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </>
  )
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ToastContainer position='top-center' autoClose={3000}/>
    <RouterProvider router={router} />
  </React.StrictMode>,
)