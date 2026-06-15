import courses from "../data/courses";
import CourseCard from "../components/CourseCard";

function Courses() {
  return (
    <div className="container mx-auto py-10 px-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        Our Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </div>
    </div>
  );
}

export default Courses;