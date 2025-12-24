import React from 'react';

function StudentCard({ student, onClick }) {
  return (
    <div 
      className="card h-100 shadow-sm" 
      onClick={() => onClick(student.id)}
      style={{ cursor: 'pointer' }}
    >
      <img 
        src={student.image} 
        className="card-img-top" 
        alt={student.fullName}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h5 className="card-title">{student.fullName}</h5>
        <p className="card-text mb-1">
          <strong>Группа:</strong> {student.group}
        </p>
        <p className="card-text mb-1">
          <strong>Курс:</strong> {student.year}
        </p>
        <p className="card-text">
          <strong>Средний балл:</strong> {student.gpa}
        </p>
      </div>
    </div>
  );
}

export default StudentCard;