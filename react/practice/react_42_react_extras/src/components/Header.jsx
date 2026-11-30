import reactLogo from "../assets/react.svg";
import { NavLink } from "react-router-dom";
import Modal from "./Modal";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className="flex items-center justify-between bg-gray-800 px-4 py-4 text-white md:px-8">
        <img src={reactLogo} alt="logo" />
        <ul className="flex gap-4">
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-red-500 underline" : ""
              }
              to="/"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-red-500 underline" : ""
              }
              to="/about"
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-red-500 underline" : ""
              }
              to="/contact"
            >
              Contact Us
            </NavLink>
          </li>
          <li>
            <button onClick={() => setIsOpen(true)}>Sign In</button>
            {/* Modal with props that make it re-usable */}
            <Modal
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              header={
                <div className="text-xl font-bold text-black">Sign In</div>
              }
              footer={
                <div className="flex justify-end gap-4">
                  <button
                    className="rounded-md bg-gray-300 px-6 py-2 font-semibold hover:bg-gray-400/80 active:bg-gray-400/60"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </button>
                  <button className="rounded-md bg-blue-300 px-6 py-2 font-bold text-black hover:bg-blue-400/80 active:bg-blue-400/60">
                    Sign In
                  </button>
                </div>
              }
            >
              <input
                placeholder="Username"
                className="grow rounded border border-gray-600 px-2 py-1 text-black"
                type="text"
              />
              <input
                placeholder="Password"
                className="grow rounded border border-gray-600 px-2 py-1 text-black"
                type="password"
              />
            </Modal>
            {/* keep children inside the modal tags */}
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;
