// bring in { Chessboard }
import { Chessboard } from 'react-chessboard';


// define ChessBoard
function ChessBoard(props) {
  // read the board information from props
  const position = props.position;
  const playerColor = props.playerColor;
  const isStarted = props.isStarted;
  const onPieceDrop = props.onPieceDrop;

  // display the board using the current position
  return (
    <Chessboard
      position={position}
      boardOrientation={playerColor}
      onPieceDrop={onPieceDrop}
      arePiecesDraggable={isStarted}
      customDarkSquareStyle={{ backgroundColor: '#a87951' }}
      customLightSquareStyle={{ backgroundColor: '#efd9b5' }}
    />
  );
}

// make ChessBoard available to other files
export default ChessBoard;
