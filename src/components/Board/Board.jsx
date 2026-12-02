// src/components/Board/Board.jsx
import { useState } from 'react';
import Square from '../Square/Square';
import './Board.css';

function calcularVencedor(casas) {
  const linhas = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
    [0, 4, 8], [2, 4, 6],            // diagonais
  ];
  for (const [a, b, c] of linhas) {
    if (casas[a] && casas[a] === casas[b] && casas[a] === casas[c]) {
      return casas[a];
    }
  }
  return null;
}

export default function Board() {
  const [casas, setCasas] = useState(Array(9).fill(null));
  const [xEhProximo, setXEhProximo] = useState(true);

  const vencedor = calcularVencedor(casas);
  const empate = !vencedor && casas.every(Boolean);

  function handleClick(i) {
    // Jogada inválida: casa ocupada ou jogo já terminou
    if (casas[i] || vencedor) return;

    const novasCasas = casas.slice(); // cópia (imutabilidade)
    novasCasas[i] = xEhProximo ? 'X' : 'O';
    setCasas(novasCasas);
    setXEhProximo(!xEhProximo);
  }

  function novoJogo() {
    setCasas(Array(9).fill(null));
    setXEhProximo(true);
  }

  let status;
  if (vencedor) status = `Vencedor: ${vencedor}`;
  else if (empate) status = 'Empate';
  else status = `Próximo jogador: ${xEhProximo ? 'X' : 'O'}`;

  return (
    <div className="board-container">
      <div className={vencedor || empate ? 'status status-fim' : 'status'}>
  {status}
</div>
      <div className="board">
        {casas.map((valor, i) => (
          <Square key={i} value={valor} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
      <button className="novo-jogo" onClick={novoJogo}>Novo Jogo</button>
    </div>
  );
}