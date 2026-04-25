import React from 'react';
import './PiecePopup.css';

function PiecePopup({ piece, onClose }) {
  return (
    <div className="piece-popup" aria-hidden="false">
      <div className="popup-bar">
        <span>piece details</span>
        <button className="popup-close" onClick={onClose} aria-label="Close popup">
          x
        </button>
      </div>
      <div className="popup-content">
        <div className="popup-image-frame">
          <img src={piece.image} alt={piece.title} />
        </div>
        <div className="popup-meta">
          <div className="popup-label">Archive note</div>
          <h2>{piece.title}</h2>
          <p>{piece.description}</p>
        </div>
      </div>
      {/* <button className="save-button" aria-pressed={false} type="button" onClick={(e) => alert('Feedback saved!')}   >
        Save Feedback
      </button> */}
    </div>
  );
}

export default PiecePopup;