import React, { useState } from 'react';
import PieceShell from './PieceShell';
import { pieces } from '../data/pieces';

import './Gallery.css';

function Gallery() {
  const [topLayer, setTopLayer] = useState(20);
  const [pieceZIndices, setPieceZIndices] = useState(
    pieces.reduce((acc, piece) => ({ ...acc, [piece.id]: 1 }), {})
  );

  const bringToFront = (pieceId) => {
    const newZIndex = topLayer + 1;
    setTopLayer(newZIndex);
    setPieceZIndices(prev => ({
      ...prev,
      [pieceId]: newZIndex
    }));
  };

  return (
    <div className="gallery" id="gallery">
      {pieces.map((piece) => (
        <PieceShell
          key={piece.id}
          piece={piece}
          zIndex={pieceZIndices[piece.id]}
          onBringToFront={() => bringToFront(piece.id)}
        />
      ))}
    </div>
  );
}

export default Gallery;