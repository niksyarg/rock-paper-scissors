import { useEffect, useRef } from 'react';
import rulesImg from '../assets/Group 21.svg'; 

function RulesModal({ isOpen, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (isOpen && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef}>
        <div className="modal-header">
          <h2>RULES</h2>
          <button ref={closeButtonRef} className="close-btn" onClick={onClose}>×</button>
        </div>
  
        <div className="rules-diagram" style={{ display: 'flex', justifyContent: 'center', padding: '20px 0' }}>
          <img 
            src={rulesImg} 
            alt="Rules Diagram" 
            style={{ width: '100%', maxWidth: '300px', height: 'auto' }}
          />
        </div>
      </div>
    </div>
  );
}

export default RulesModal;