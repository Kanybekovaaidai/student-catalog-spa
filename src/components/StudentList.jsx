import React, { useState } from 'react';
import StudentCard from './StudentCard';
import students from '../data/students';

function StudentList({ onSelectStudent }) {
  const [visibleCount, setVisibleCount] = useState(10); // Показываем сначала 10

  // Функция для показа ещё студентов
  const showMore = () => {
    setVisibleCount(prev => prev + 10);
  };

  // Берем только видимых студентов
  const visibleStudents = students.slice(0, visibleCount);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Каталог студентов</h1>
      <p className="text-center text-muted mb-4">
        Найдено студентов: {students.length} | Показано: {visibleStudents.length}
      </p>
      
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
        {visibleStudents.map(student => (
          <div key={student.id} className="col">
            <StudentCard 
              student={student} 
              onClick={onSelectStudent}
            />
          </div>
        ))}
      </div>

      {/* Кнопка "Показать ещё" */}
      {visibleCount < students.length && (
        <div className="text-center mt-5">
          <button 
            className="btn btn-primary btn-lg"
            onClick={showMore}
          >
            Показать ещё студентов
          </button>
          <p className="text-muted mt-2">
            Показано {visibleCount} из {students.length} студентов
          </p>
        </div>
      )}

      {/* Сообщение когда все студенты показаны */}
      {visibleCount >= students.length && students.length > 0 && (
        <div className="alert alert-info text-center mt-4">
          Все студенты загружены!
        </div>
      )}
    </div>
  );
}

export default StudentList;