import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavigationBar";
import Footer from "../components/Footer";
import HeroPhoto from "../assets/run-hero.png";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center">
      <Navbar />
      <div className="flex flex-col mt-18 md:mt-0 md:flex-row items-center justify-center w-[70%] min-h-[50vh] px-8 text-black">
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-4">Welcome to Fake Fun!</h1>
          <p className="text-lg mb-6">
            Generate fake data for your running tracking easily and quickly. Any
            form, anywhere, anytime!
          </p>
        </div>
        <div className="flex-1 flex justify-end">
          <img
            src={HeroPhoto}
            alt="Photo for Hero"
            className="max-w-md w-full h-auto"
          />
        </div>
      </div>
      <div className="flex flex-col items-center justify-center w-full py-8 bg-gray-100 ">
        <ul className="relative flex flex-col md:flex-row gap-32">
          <li className="md:shrink md:basis-0 flex-1 group flex gap-x-4 md:block">
            <div className="min-w-16 min-h-16 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-base align-middle">
              <span className="size-16 flex justify-center items-center shrink-0 bg-gray-100 font-bold text-gray-800 rounded-full text-2xl">
                1
              </span>
              <div className="mt-4 w-px h-full md:mt-0 md:ms-12 md:w-full md:h-px md:flex-1 bg-black group-last:hidden"></div>
            </div>
            <div className="grow md:grow-0 md:mt-6 pb-8">
              <span className="block text-lg font-bold text-gray-800">
                Design
              </span>
              <p className="text-base text-gray-500">Design your route.</p>
            </div>
          </li>

          <li className="md:shrink md:basis-0 flex-1 group flex gap-x-4 md:block">
            <div className="min-w-16 min-h-16 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-base align-middle">
              <span className="size-16 flex justify-center items-center shrink-0 bg-gray-100 font-bold text-gray-800 rounded-full text-2xl">
                2
              </span>
              <div className="mt-4 w-px h-full md:mt-0 md:ms-12 md:w-full md:h-px md:flex-1 bg-black group-last:hidden"></div>
            </div>
            <div className="grow md:grow-0 md:mt-6 pb-8">
              <span className="block text-lg font-bold text-gray-800">
                Customize
              </span>
              <p className="text-base text-gray-500">
                Adjust the data you want.
              </p>
            </div>
          </li>

          <li className="md:shrink md:basis-0 flex-1 group flex gap-x-4 md:block">
            <div className="min-w-16 min-h-16 flex flex-col items-center md:w-full md:inline-flex md:flex-wrap md:flex-row text-base align-middle">
              <span className="size-16 flex justify-center items-center shrink-0 bg-gray-100 font-bold text-gray-800 rounded-full text-2xl">
                3
              </span>
              <div className="mt-4 w-px h-full md:mt-0 md:ms-4 md:w-full md:h-px md:flex-1 bg-gray-200 group-last:hidden"></div>
            </div>
            <div className="grow md:grow-0 md:mt-6 pb-8">
              <span className="block text-lg font-bold text-gray-800">
                Generate
              </span>
              <p className="text-base text-gray-500">One click, generated.</p>
            </div>
          </li>
        </ul>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
