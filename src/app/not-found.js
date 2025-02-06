import Link from "next/link";

const ErrorPages = () => {
  return (
    <div>
      <div
        data-aos="flip-up"
        className="bg-gradient-to-br via-blue-600 z-50 from-violet-600 to-violet-500 backdrop-blur-2xl  text-gray-200 w-full px-3 md:px-0 pt-24 pb-16 flex items-center justify-center "
      >
        <div className="bg-gradient-to-br via-blue-600 z-50 from-violet-600 to-violet-500 backdrop-blur-2xl  text-gray-200 border border-gray-200 flex flex-col items-center justify-center px-4 md:px-8 lg:px-24 py-8 rounded-lg shadow-2xl shadow-violet-500">
          <p className="text-3xl md:text-7xl lg:text-9xl font-bold tracking-wider text-gray-100">
            404
          </p>
          <p className="text-2xl md:text-3xl lg:text-5xl font-bold tracking-wider text-gray-100 mt-4">
            পেজটি পাওয়া যায় নি
          </p>
          <p className="text-gray-100 mt-4 pb-4 border-b-2 text-center">
            সুব্রত দাস,এই পেজটি সংযোজনের জন্য কাজ শুরু করেছেন.....।
          </p>
          <Link
            href="#"
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-gray-100 px-4 py-2 mt-6 rounded transition duration-150"
            title="Return Home"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z"></path>
            </svg>
            <Link href="/">ফিরে যান</Link>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPages;
