import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from './App';

// pages
import LoginScreen from './Auth/LoginScreen';
import SignupScreen from './Auth/SignupScreen';
import ChatScreen from './Auth/ChatScreen';
import Panel from './Auth/Admin/panel';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/chat/:deptValue/:semesterValue/:subjectValue" element={<ChatScreen />} />
        <Route path="/auth/admin/panel" element={<Panel />} />
      </Routes>
    </Router>
  </React.StrictMode>
);