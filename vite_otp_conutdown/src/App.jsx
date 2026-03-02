import React from 'react';
import './App.css';
import OtpTimer from './Components/OtpTimer';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>OTP Verification</h1>
        <OtpTimer />
      </header>
    </div>
  );
}

export default App;
