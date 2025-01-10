import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FDM_logo from '../assets/FDM_Logo_Green.png';

function TopNavbar() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  const handleLogout = () => {
    navigate('');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [userMenuOpen]);

  return (
    <div className="sticky top-0 z-50 w-full bg-blackCurrant shadow-lg text-white">
      <nav className="flex items-center justify-between px-6 py-4">
        <img src={FDM_logo} alt="Logo" className="h-8" />

        {(
          <div className="flex items-center">
            <ul className="hidden md:flex space-x-6">
              <li>
                <Link to="/lms/consultantname/dashboard" className="hover:underline">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/lms/consultantname/profile" className="hover:underline">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/lms/consultantname/skills" className="hover:underline">
                  Skills
                </Link>
              </li>
            </ul>
            <div ref={menuRef} className="relative">
              <button onClick={toggleUserMenu} className='pl-4'>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="h-8 w-8 text-white"
                >
                  <path
                    fill="#c5ff00"
                    d="M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM49.3 464l349.5 0c-8.9-63.3-63.3-112-129-112l-91.4 0c-65.7 0-120.1 48.7-129 112zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z"
                  />
                </svg>
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-coolGrey shadow-md rounded-md">
                  <a href="/comingsoon" className="block px-4 py-2 text-white hover:bg-gray-200">
                    Settings
                  </a>
                  <a href="/comingsoon" className="block px-4 py-2 text-white hover:bg-gray-200">
                    Technical Support
                  </a>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-white hover:bg-gray-200"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}

export default TopNavbar;
