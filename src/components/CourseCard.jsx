import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="shadow-lg rounded-lg overflow-hidden">

      <img
        src={course.image}
        alt={course.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {course.name}
        </h2>

        <p className="my-3">
          {course.description}
        </p>

        <Link
          to={`/courses/${course.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;