
import './Square.css';

export default function Square({ value, onSquareClick }) {
  const classe = value ? `square ${value.toLowerCase()}` : 'square';

  return (
    <button className={classe} onClick={onSquareClick}>
      {value}
    </button>
  );
}