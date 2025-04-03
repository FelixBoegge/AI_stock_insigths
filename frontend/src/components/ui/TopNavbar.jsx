import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FDM_logo from '../../assets/FDM_Logo_Green.png';

function TopNavbar() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Check if user is logged in
  // AND if Token is still valid
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    // const tokenIsValid=false;
    // use fetch ANY API to check for 401!
    // fetch(); 
    // if (!tokenIsValid) {
    //   handleLogout();
    // }
    setIsLoggedIn(!!token);
  }, []);

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('authToken'); // Deletes auth token
    setIsLoggedIn(false);
    setUserMenuOpen(false);
    navigate('/lms/login'); // Navigate to login page after logout
  };

  // Close menu when clicking somewhere else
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
    <div className='w-full'>
      <nav className='relative z-20 flex items-center justify-between bg-blackCurrant p-3 shadow-lg'>
        {/* Logo always visible */}
        <img src={FDM_logo} alt='Logo' className='h-8' />

        {/* Visible for logged-in user */}
        {isLoggedIn && (
          <>
            <ul id='navbar' className='hidden items-center justify-center md:flex'>
              <li className='inline-block list-none px-5'>
                <Link
                  to='/lms/consultantname/dashboard'
                  className='rounded-3xl px-3 py-2 text-xl font-medium text-coconutWhite transition duration-200 hover:bg-coconutWhite hover:text-blackCurrant'
                >
                  Dashboard
                </Link>
              </li>
              <li className='inline-block list-none px-5'>
                <Link
                  to='/lms/consultantname/profile'
                  className='rounded-3xl px-3 py-2 text-xl font-medium text-coconutWhite transition duration-200 hover:bg-coconutWhite hover:text-blackCurrant'
                >
                  Profile
                </Link>
              </li>
              <li className='inline-block list-none px-5'>
                <Link
                  to='/lms/consultantname/skills'
                  className='rounded-3xl px-3 py-2 text-xl font-medium text-coconutWhite transition duration-200 hover:bg-coconutWhite hover:text-blackCurrant'
                >
                  Skills
                </Link>
              </li>
              <li className='inline-block list-none px-5'>
                <Link
                  to='/lms/my_learning'
                  className='rounded-3xl px-3 py-2 text-xl font-medium text-coconutWhite transition duration-200 hover:bg-coconutWhite hover:text-blackCurrant'
                >
                  My Learning
                </Link>
              </li>
              <li className='inline-block list-none px-5'>
                <Link
                  to='/lms/consultantname/my_library'
                  className='rounded-3xl px-3 py-2 text-xl font-medium text-coconutWhite transition duration-200 hover:bg-coconutWhite hover:text-blackCurrant'
                >
                  My Library
                </Link>
              </li>
              <li className='inline-block list-none px-5'>
                <Link
                  to='/lms/consultantname/accreditation'
                  className='rounded-3xl px-3 py-2 text-xl font-medium text-coconutWhite transition duration-200 hover:bg-coconutWhite hover:text-blackCurrant'
                >
                  Accreditation
                </Link>
              </li>
            </ul>

            <div className='relative hidden items-center md:flex' ref={menuRef}>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 448 512'
                className='me-2 h-8 w-8 cursor-pointer'
                onClick={toggleUserMenu}
              >
                <path
                  fill='#c5ff00'
                  d='M304 128a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM49.3 464l349.5 0c-8.9-63.3-63.3-112-129-112l-91.4 0c-65.7 0-120.1 48.7-129 112zM0 482.3C0 383.8 79.8 304 178.3 304l91.4 0C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7L29.7 512C13.3 512 0 498.7 0 482.3z'
                />
              </svg>

              {userMenuOpen && (
                <div className='absolute right-0 top-full z-50 mt-3 w-48 rounded-md bg-coolGrey py-2 shadow-lg'>
                  <a href='/comingsoon' className='block px-4 py-2 text-blackCurrant hover:font-bold'>
                    Settings
                  </a>
                  <a href='/comingsoon' className='block px-4 py-2 text-blackCurrant hover:font-bold'>
                    Technical Support
                  </a>
                  <button
                    onClick={handleLogout}
                    className='w-full px-4 py-2 text-left text-blackCurrant hover:font-bold'
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </nav>
    </div>
  );
}

export default TopNavbar;
