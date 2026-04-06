import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <div className="mb-8">
          <h1 className="text-6xl md:text-7xl font-bold text-red-primary mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-navy-dark mb-4">
            الصفحة غير موجودة
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
            عذراً، الصفحة التي تبحث عنها غير موجودة. يرجى التحقق من الرابط أو العودة إلى الصفحة الرئيسية.
          </p>
        </div>
        <Link
          to="/"
          className="inline-block bg-red-primary text-white font-bold py-3 px-8 rounded-lg hover:opacity-90 transition"
        >
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
