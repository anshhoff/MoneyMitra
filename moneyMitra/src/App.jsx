import { useState } from 'react'
import WelcomePage from './WelcomePage'
import ChatInterface from './ChatInterface'
import './App.css'

function App() {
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

export default App
