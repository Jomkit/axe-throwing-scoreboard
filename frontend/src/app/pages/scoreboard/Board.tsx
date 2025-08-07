import { useScore } from '@/hooks/useScore.ts';
import React from 'react';
import PlayerScore from '../../../components/PlayerScore';
import { redirect } from 'react-router';


function Board() {
  const playerOneName = localStorage.getItem('playerOneName');
  if(!playerOneName) {
    alert("Please write your name");
    redirect("/scoreboard/setup");
  }
  
  const [ p1Score, turn, handleSubmit, submitBtnRef ]: [ number[], number, React.FormEventHandler, React.RefObject<HTMLButtonElement>] = useScore();  
  
  return (
    <div>
      {/* <span>&#10576;</span> */}

      <h2>{ turn <= p1Score.length ? `Turn ${turn}` : "Game Over" }</h2>

      <PlayerScore playerName={playerOneName!} playerScore={p1Score} handleSubmit={handleSubmit} submitBtnRef={submitBtnRef} />
    </div>
  )
}

export default Board