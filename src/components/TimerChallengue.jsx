import { useState, useRef } from 'react';
import ResultModal from './ResultModal';

export default function TimerChallengue({ title, targetTime }) {

  const [timeReamining, setTimeReamining] = useState(targetTime * 1000)

  const timerIsActive = timeReamining > 0 && timeReamining < targetTime * 1000;

  if (timeReamining <= 0) {
    clearImmediate(timer.current);
    setTimeReamining(targetTime * 1000);
  }

  //Ref se usa como referencia hacia un elemento que NO renderiza la UI pero
  //es necesario mantenerlo vivo entre instancias
  const timer = useRef(null);

  //Ref se usa como referencia para tener un elemento del DOM y manipularlo
  const dialog = useRef(null);

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeReamining((prevTimeRemaining => {
        prevTimeRemaining - 10;
      }))
    }, 10);

  }

  function handleStop() {
    clearInterval(timer.current);
  }

  return (
    <>
      <ResultModal ref={dialog} result='lost' targetTime={targetTime} />
      <section className='challenge'>
        <h2>{title}</h2>
        {timerExpired && <p>You Lost</p>}
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? 's' : ''}
        </p>
        <p>
          <button onClick={timerStarted ? handleStop : handleStart}> {timerStarted ? 'Stop' : 'Start'} Challenge </button>
        </p>
        <p className={timerStarted ? 'active' : undefined}>
          {timerStarted ? 'Time is running' : 'Timer inactive'}
        </p>
      </section>
    </>
  );
}