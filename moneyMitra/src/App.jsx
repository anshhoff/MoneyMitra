import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import WelcomePage from './WelcomePage'
import ChatInterface from './ChatInterface'
import './App.css'

function MainApp() {
  // State Management
  const [appState, setAppState] = useState('welcome') // 'welcome' or 'chat'
  const [userData, setUserData] = useState(null) // Store user's occupation, age, and goal

  // Logic Flow - Handle form submission from WelcomeScreen
  const handleUserDataSubmission = (formData) => {
    setUserData({
      occupation: formData.occupation,
      ageGroup: formData.ageGroup,
      primaryGoal: formData.primaryGoal
    });
    setAppState('chat');
  };

  // Conditional Rendering based on appState
  if (appState === 'welcome') {
    return <WelcomePage onStart={handleUserDataSubmission} />
  }

  if (appState === 'chat') {
    return <ChatInterface userDetails={userData} />
  }

  // Fallback (should never reach here)
  return <WelcomePage onStart={handleUserDataSubmission} />
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Login Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected App Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainApp />
              </ProtectedRoute>
            }
          />
          
          {/* Fallback - Redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
