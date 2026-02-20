import Player from './components/Player.jsx';
import TimerChallengue from './components/TimerChallengue.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallengue title="Easy1" targetTime={1} />
        <TimerChallengue title="Not easy" targetTime={5} />
        <TimerChallengue title="Hard" targetTime={10} />
        <TimerChallengue title="Harder" targetTime={20} />
      </div>
    </>
  );
}

export default App;
