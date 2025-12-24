import React from 'react';

function StudentDetail({ student, onBack }) {
  if (!student) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">Студент не найден</div>
        <button className="btn btn-primary" onClick={onBack}>
          Назад к списку
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <button 
        className="btn btn-outline-primary mb-4"
        onClick={onBack}
      >
        ← Назад к списку
      </button>

      <div className="card shadow">
        <div className="row g-0">
          {/* Фото студента */}
          <div className="col-md-4">
            <img 
              src={student.image} 
              className="img-fluid rounded-start h-100"
              alt={student.fullName}
              style={{ objectFit: 'cover' }}
            />
          </div>
          
          {/* Информация о студенте */}
          <div className="col-md-8">
            <div className="card-body">
              <h2 className="card-title">{student.fullName}</h2>
              <p className="card-text text-muted">ID: {student.id}</p>
              
              <div className="row mt-4">
                <div className="col-md-6">
                  <h5>Основная информация</h5>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      <strong>Группа:</strong> {student.group}
                    </li>
                    <li className="list-group-item">
                      <strong>Курс:</strong> {student.year}
                    </li>
                    <li className="list-group-item">
                      <strong>Средний балл:</strong> {student.gpa}
                    </li>
                    <li className="list-group-item">
                      <strong>Специальность:</strong> {student.major}
                    </li>
                    <li className="list-group-item">
                      <strong>Дата рождения:</strong> {student.birthDate}
                    </li>
                  </ul>
                </div>
                
                <div className="col-md-6">
                  <h5>Контакты</h5>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      <strong>Email:</strong> {student.email}
                    </li>
                    <li className="list-group-item">
                      <strong>Телефон:</strong> {student.phone}
                    </li>
                    <li className="list-group-item">
                      <strong>Адрес:</strong> {student.address}
                    </li>
                  </ul>
                </div>
              </div>

              {/* Предметы */}
              <div className="mt-4">
                <h5>Изучаемые предметы</h5>
                <div className="d-flex flex-wrap gap-2">
                  {student.courses.map((course, index) => (
                    <span key={index} className="badge bg-primary">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Дополнительная информация */}
              <div className="mt-4">
                <div className="card">
                  <div className="card-body">
                    <h6 className="card-subtitle mb-2 text-muted">
                      Дополнительная информация
                    </h6>
                    <p className="card-text">
                      Студент обучается на {student.year} курсе по специальности 
                      "{student.major}". Средний балл успеваемости составляет {student.gpa}.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetail;