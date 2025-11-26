
import { useState } from 'react';
import './App.css';
import Startgame from './components/stratgm/Startgame';
import Gameplay from './components/stratgm/gameplay/Gameplay';


function App() {
  const [IsGameStarted, setIsGameStarted] = useState(false);

  const togglegameplay = () => {
    setIsGameStarted((prev) => !prev)
  }



  return (
    <div>
      {IsGameStarted ? <Gameplay/> : <Startgame toggle = {togglegameplay}/>}
    
    </div>
  );
}

export default App;
