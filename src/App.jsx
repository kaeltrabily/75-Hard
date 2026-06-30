import React from 'react';
import { ChallengeProvider, useChallenge } from './context/ChallengeContext';
import Dashboard from './components/Dashboard';
import StartScreen from './components/StartScreen';

function AppContent() {
  const { state } = useChallenge();

  return (
    <div className="container">
      {state.isActive ? <Dashboard /> : <StartScreen />}
    </div>
  );
}

function App() {
  return (
    <ChallengeProvider>
      <AppContent />
    </ChallengeProvider>
  );
}

export default App;
