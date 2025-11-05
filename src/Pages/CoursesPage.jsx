import React, { useState } from "react";
import { courses } from "./coursesData";
import  NotesModal  from "./NotesModal";


const CoursesPage = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="courses-container">
      <h1 className="page-title">Available Courses</h1>
      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h2>{course.title}</h2>
            <p>Instructor: {course.instructor}</p>
            <button
              onClick={() => setSelectedCourse(course)}
              className="notes-btn"
            >
              Course Notes
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCourse && (
        <NotesModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
};

export default CoursesPage;
