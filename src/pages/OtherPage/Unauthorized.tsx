// src/pages/OtherPage/Unauthorized.tsx

import { Link, useLocation } from "react-router";


const Unauthorized = () => {
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">Unauthorized Access</h1>
      <p className="mb-6">You don't have permission to access this page.</p>
      <Link
        to={from}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Go Back
      </Link>
      <Link
        to="/"
        className="mt-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default Unauthorized;