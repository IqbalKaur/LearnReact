import { useState } from 'react'
import { Link } from 'react-router-dom'
import './TicTacToe.css'

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function calculateWinner(squares) {
  for (const [a, b, c] of LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

export default function TicTacToe() {
  const [squares, setSquares] = useState(() => Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  const winner = calculateWinner(squares)
  const filled = squares.every(Boolean)
  const draw = !winner && filled
  const gameOver = Boolean(winner) || draw

  let status
  if (winner) {
    status = `Winner: ${winner}`
  } else if (draw) {
    status = 'Draw'
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`
  }

  function handleSquareClick(index) {
    if (squares[index] || gameOver) return

    setSquares((prev) => {
      const next = [...prev]
      next[index] = xIsNext ? 'X' : 'O'
      return next
    })
    setXIsNext((v) => !v)
  }

  function handleReset() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  return (
    <div className="tic-tac-toe">
      <header className="tic-tac-toe__header">
        <Link className="tic-tac-toe__back" to="/">
          ← Home
        </Link>
        <h1 className="tic-tac-toe__title">Tic Tac Toe</h1>
      </header>

      <p className="tic-tac-toe__status" role="status" aria-live="polite">
        {status}
      </p>

      <div className="tic-tac-toe__board" role="grid" aria-label="Tic tac toe board">
        {squares.map((value, i) => (
          <button
            key={i}
            type="button"
            className="tic-tac-toe__cell"
            disabled={Boolean(value) || gameOver}
            onClick={() => handleSquareClick(i)}
            aria-label={value ? `Cell ${i + 1}, ${value}` : `Cell ${i + 1}, empty`}
          >
            {value}
          </button>
        ))}
      </div>

      <button type="button" className="tic-tac-toe__reset" onClick={handleReset}>
        Play again
      </button>
    </div>
  )
}
