import { useState, useRef } from 'react';
import ResultModal from './ResultModal';

export default function TimerChallengue({ title, targetTime }) {
  //Ref se usa como referencia hacia un elemento que NO renderiza la UI pero
  //es necesario mantenerlo vivo entre instancias
  //El timer debe de permanecer entre cada renderizado ya que se debe de detener, si no
  //se crea un nuevo timer entre cada renderizado
  const timer = useRef(null);

  //Ref se usa como referencia para tener un elemento del DOM y manipularlo
  const dialog = useRef(null);

  const [timeReamining, setTimeReamining] = useState(targetTime * 1000)
  const timerIsActive = timeReamining > 0 && timeReamining < targetTime * 1000;

  if (timeReamining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleReset(){
    setTimeReamining(targetTime * 1000);
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeReamining((prevTimeRemaining => {
        return prevTimeRemaining - 10;
      }))
    }, 10);

  }

  function handleStop() {
    clearInterval(timer.current);
    dialog.current.open();
  }

  return (
    <>
      <ResultModal 
        ref={dialog} 
        targetTime={targetTime} 
        remainingTime={timeReamining}
        onReset={handleReset}
      />
      <section className='challenge'>
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? 's' : ''}
        </p>
        <p>
          <button onClick={timerIsActive ? handleStop : handleStart}> {timerIsActive ? 'Stop' : 'Start'} Challenge </button>
        </p>
        <p className={timerIsActive ? 'active' : undefined}>
          {timerIsActive ? 'Time is running' : 'Timer inactive'}
        </p>
      </section>
    </>
  );
}