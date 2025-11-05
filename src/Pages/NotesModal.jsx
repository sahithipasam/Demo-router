import React from "react";

const NotesModal = ({ course, onClose }) => {
  // Map course titles to PDF filenames
  const coursePDFs = {
    Cardiology: "/notes/Cardiology-Notes.pdf",
    Neurology: "/notes/Neurology-Notes.pdf",
    Orthopedics: "/notes/Orthopedics-Notes.pdf",
    Pediatrics: "/notes/Pediatrics-Notes.pdf",
  };

  const pdfPath = coursePDFs[course.title]; // Get the PDF link for this course

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{course.title} - Notes</h2>

        <div className="pdf-viewer-container">
          {/* Direct link to open PDF in a new tab */}
          {pdfPath ? (
            <a
              href={pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="open-pdf-btn"
            >
              Open PDF
            </a>
          ) : (
            <p>No notes available for this course.</p>
          )}
        </div>

        <button onClick={onClose} className="close-btn">
          Close
        </button>
      </div>
    </div>
  );
};

export default NotesModal;
