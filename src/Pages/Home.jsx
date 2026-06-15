import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-5xl font-bold mb-6">
            Learn New Skills Online
          </h1>

          <p className="mb-6 text-gray-600">
            Explore top courses and boost your career.
          </p>

          <Link
            to="/courses"
            className="bg-blue-600 text-white px-6 py-3 rounded"
          >
            Explore Courses
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt=""
          className="rounded-xl"
        />
      </div>
    </div>
  );
}

export default Home;