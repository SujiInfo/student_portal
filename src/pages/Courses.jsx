import { Link } from "react-router-dom";

const courses = [
  { id: 1, name: "React" },
  { id: 2, name: "Java" },
  { id: 3, name: "Python" },
  { id: 4, name: "Machine Learning" },
  { id: 5, name: "Data Science" }
];

function Courses() {

  return (
    <div>

      <h2>Courses</h2>

      <ul>
        {courses.map(course => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`}>
              {course.name}
            </Link>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Courses;