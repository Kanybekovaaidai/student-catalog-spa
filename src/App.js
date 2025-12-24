import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import students from './data/students';

function App() {
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  // Находим выбранного студента по ID
  const selectedStudent = students.find(student => student.id === selectedStudentId);

  return (
    <div className="App">
      {/* Шапка */}
      <header className="bg-primary text-white py-3">
        <div className="container">
          <h1 className="text-center">🎓 Университетский каталог студентов</h1>
          <p className="text-center mb-0">
            Информационная система для управления данными студентов
          </p>
        </div>
      </header>

      {/* Основной контент */}
      <main>
        {selectedStudent ? (
          <StudentDetail 
            student={selectedStudent}
            onBack={() => setSelectedStudentId(null)}
          />
        ) : (
          <StudentList onSelectStudent={setSelectedStudentId} />
        )}
      </main>

      {/* Подвал */}
      <footer className="bg-light py-4 mt-5">
        <div className="container text-center">
          <p className="text-muted mb-2">
            © 2024 Каталог студентов. Все права защищены.
          </p>
          <p className="text-muted small">
            Используется React + Bootstrap | Студентов в базе: {students.length}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
