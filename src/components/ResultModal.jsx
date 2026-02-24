import { useImperativeHandle, useRef } from "react"
import { createPortal } from "react-dom";

export default function ResultModal({ref, targetTime, remainingTime, onReset}) {
  const dialog = useRef();

  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime/1000).toFixed(2);
  const score = Math.round((1- formattedRemainingTime/targetTime)*100);

  //useImperativeHnadle utiliza para poner como un alias a una funcion llamada, para no tener
  //una fuerte relacion entre ambos
  //Lleva una "ref" que se usara para conectar el componente a llamar con una "ref" que utiliza el padre para llamarlo
  useImperativeHandle(ref, () => {
    return {
      open(){
        dialog.current.showModal();
      }
    };
  });

  // createPortal busca el id='portal' del HTML para mandar el elemento arriba del DOM 
  return createPortal(
    <dialog ref={dialog} className="result-modal" onClose={onReset}>
      {userLost && <h2>You lost</h2>}
      {!userLost && <h2>You Score {score}</h2>}
      <p>The target time was <strong>{targetTime} seconds.</strong></p>
      <p>You stopped the timer with <strong>{formattedRemainingTime} seconds left.</strong></p>
      <form method="dialog" onSubmit={onReset}>
        <button >Close</button>
      </form>
    </dialog>
    , document.getElementById('modal')
  )
}