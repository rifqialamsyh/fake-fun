import { useNavigate } from "react-router-dom";

const footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-black rounded shadow-sm m-4 w-[50%] mt-8 mx-auto">
      <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
        <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
          © 2025{" "}
          <a href="" className="hover:underline">
            FakeFun
          </a>
          . All Rights Reserved.
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-gray-500 dark:text-gray-400 sm:mt-0">
          <li>
            <button
              onClick={() => navigate("/termsofservice")}
              className="hover:underline me-4 md:me-6"
            >
              Terms of Service
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default footer;
