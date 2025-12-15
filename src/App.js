import React from 'react';
import LoadingScreen from './components/LoadingScreen';
import VideoSection from './components/VideoSection';

function App() {
  return (
    <div className="App">
      <LoadingScreen />
      <VideoSection />
    </div>
  );
}

export default App;