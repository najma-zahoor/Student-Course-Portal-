import {
  FaFacebook,
  FaInstagram,
  FaTwitter
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">

      <div className="container mx-auto text-center">

        <h2 className="text-xl mb-4">
          CoursePortal
        </h2>

        <div className="flex justify-center gap-5 text-2xl">
          <FaFacebook />
          <FaInstagram />
          <FaTwitter />
        </div>

        <p className="mt-4">
          © 2026 All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;