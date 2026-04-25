import React, { useState } from 'react';
import { CanMoveElement, CanToggleElement } from "@playhtml/react";
import PiecePopup from './PiecePopup';
import './PieceShell.css';

function PieceShell({ piece, zIndex, onBringToFront }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isClaimed, setIsClaimed] = useState(false);

  const handleDoubleClick = (e) => {
    if (e.target.closest('.popup-close') || e.target.closest('.claim-button')) {
      return;
    }
    e.stopPropagation();
    onBringToFront();
    setIsPopupOpen(!isPopupOpen);
  };

  const handleClosePopup = (e) => {
    e.stopPropagation();
    onBringToFront();
    setIsPopupOpen(false);
  };

  const handleClaim = (e) => {
    e.stopPropagation();
    setIsClaimed(!isClaimed);
  };

  return (
    <CanMoveElement>
      <div
        className={`piece-shell ${isPopupOpen ? 'popup-open' : ''} ${isClaimed ? 'is-claimed' : ''}`}
        style={{ left: piece.position.left, top: piece.position.top, zIndex }}
        onPointerDown={() => onBringToFront()}
        onDoubleClick={handleDoubleClick}
      >
        <div className="piece">
          <img src={piece.image} alt={piece.title} />
          <CanToggleElement>
            <button
              className={`claim-button ${isClaimed ? 'is-claimed' : ''}`}
              onClick={handleClaim}
              aria-pressed={isClaimed}
              type="button"
            >
              {isClaimed ? 'Claimed' : 'Unclaimed'}
            </button>
          </CanToggleElement>
        </div>
        {isPopupOpen && <PiecePopup piece={piece} onClose={handleClosePopup} />}
      </div>
    </CanMoveElement>
  );
}

export default PieceShell;