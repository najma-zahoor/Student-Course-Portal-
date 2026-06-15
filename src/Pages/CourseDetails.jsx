import { useParams } from "react-router-dom";
import courses from "../data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Course Not Found
      </h1>
    );
  }

  return (
    <div className="container mx-auto py-12 px-6">

      <img
        src={course.image}
        alt={course.name}
        className="w-full h-96 object-cover rounded-lg"
      />

      <h1 className="text-4xl font-bold mt-6">
        {course.name}
      </h1>

      <p className="mt-4">
        {course.description}
      </p>

      <div className="mt-6 space-y-2">
        <p>
          <strong>Instructor:</strong>{" "}
          {course.instructor}
        </p>

        <p>
          <strong>Duration:</strong>{" "}
          {course.duration}
        </p>

        <p>
          <strong>Price:</strong>{" "}
          {course.price}
        </p>
      </div>
    </div>
  );
}

export default CourseDetails;