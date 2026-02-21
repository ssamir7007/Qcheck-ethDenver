"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const Header = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setIsLoggedIn(!!(typeof window !== "undefined" && localStorage.getItem("token")));
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/");
  };
  if (pathname === "/register" || pathname === "/login") {
    return null;
  }

  return (
    <nav className="flex-wrap lg:flex bg-black items-center w-[100%] m-auto py-4 px-10 rounded-b-[2rem]">
      <div className="flex items-center mb-10 lg:mb-0 w-1/4">
        <Link href="/">
          <h1 className="text-fuchsia-400 font-bold text-3xl">QCheck</h1>
        </Link>
        <button
          className="md:hidden w-10 h-10 ml-auto flex items-center justify-center border-blue-500 text-blue-500 rounded-md"
          onClick={() => setNavbarOpen(!navbarOpen)}
        >
          <h1 className="text-white bg-purple-500 w-16 font-bold text-3xl flex justify-center items-center absolute right-2 border-2 hover:bg-purple-500 hover:text-white border-purple-500 rounded-sm">
            &#8801;
          </h1>
        </button>
      </div>
      <ul
        className={`lg:flex flex-col lg:flex-row lg:items-center lg:mx-auto lg:space-x-8 xl:space-x-14 ${
          !navbarOpen ? "hidden" : "flex"
        }`}
      >
        <li className="font-semibold text-white hover:text-purple-500 transition ease-in-out duration-300 mb-5 lg:mb-0">
          <a href="#blockchain">
            BlockChain <span className="text-purple-500">trust</span>
          </a>
        </li>
        <li className="font-semibold text-white hover:text-purple-500 transition ease-in-out duration-300 mb-5 lg:mb-0">
          <a href="#industries">
            Industries <span className="text-purple-500">we serve</span>
          </a>
        </li>

        <li className="font-semibold text-white hover:text-purple-500 transition ease-in-out duration-300 mb-5 lg:mb-0">
          <a href="#">
            About <span className="text-purple-500">us</span>
          </a>
        </li>
      </ul>
      <div
        className={`lg:flex flex-col md:flex-row md:items-center text-center gap-8 md:space-x-6 ${
          !navbarOpen ? "hidden" : "flex"
        }`}
      >
        <Link
          href="/verifyproduct"
          className="text-white font-medium hover:text-purple-400 transition-colors"
        >
          Verify Product
        </Link>
        {isLoggedIn ? (
          <>
            <Link
              href="/add"
              className="text-[#4461F2] relative py-2 px-6 font-semibold rounded-[50px] overflow-hidden bg-white transition-all duration-400 ease-in-out shadow-lg hover:scale-105 hover:text-white hover:shadow-xl active:scale-90"
            >
              Add Product
            </Link>
            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-red-300 font-semibold py-2 px-4 transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="text-white font-medium hover:text-purple-400 transition-colors"
            >
              Login
            </Link>
            <button>
              <Link
                href="/register"
                className="text-[#4461F2] relative py-2 px-6 font-semibold rounded-[50px] overflow-hidden bg-white transition-all duration-400 ease-in-out shadow-lg hover:scale-105 hover:text-white hover:shadow-xl active:scale-90"
              >
                Register
              </Link>
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;
