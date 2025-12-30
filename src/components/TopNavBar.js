import React, { Fragment, useContext, useEffect, useState, useRef } from "react";
import { Transition, Menu } from "@headlessui/react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router-dom";
import OImage from "./reusable/OImage";
import { IoIosArrowDown } from "react-icons/io";
import { TbLogout2, TbMoon, TbPasswordUser, TbSun } from "react-icons/tb";
import { LiaUserEditSolid } from "react-icons/lia";
import i18n from "i18next";

const TopNavBar = () => {
  const {
    logoutUser,
    user,
    handleSidebar,
    pageName,
    updatePageName,
    sidebarStatus,
  } = useContext(AuthContext);

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [showLangMenu, setShowLangMenu] = useState(false);
  const langMenuRef = useRef(null);

  const languages = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "hi", name: "हिंदी", flag: "🇮🇳" },
    // { code: "es", name: "Español", flag: "🇪🇸" },
    // { code: "fr", name: "Français", flag: "🇫🇷" },
    // { code: "de", name: "Deutsch", flag: "🇩🇪" },
  ];

  const [selectedLang, setSelectedLang] = useState(languages[0]);

  const handleSelect = (lang) => {
    setSelectedLang(lang);
    setShowLangMenu(false);
    i18n.changeLanguage(lang.code);
    localStorage.setItem("lang", lang.code);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure to logout?")) logoutUser();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setShowLangMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Theme toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Restore selected language
  useEffect(() => {
    const savedLang = localStorage.getItem("lang");
    if (savedLang) {
      const lang = languages.find((l) => l.code === savedLang);
      if (lang) setSelectedLang(lang);
    }
  }, []);

  return (
    <div className="linHeader border-b  py-4 px-2 md:px-8 bg-bg relative">
      <header className="bg-bg flex items-center justify-between">
        {/* Left side - Menu and Page Title */}
        <div className="flex items-center">
         {
          sidebarStatus!=='open'&&(
             <div
            className={`mr-4 text-text z-50 md:hidden cursor-pointer ${sidebarStatus === "open" ? "showToggleMenu" : ""
              }`}
            onClick={() => handleSidebar()}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </div>
          )
         }

          <h1 className="flex hidden items-center text-sm text-text font-medium">
            {pageName}
          </h1>
        </div>

        {/* Right side */}
        <div className="flex items-center md:gap-4  relative">
          {/* 🌐 Language Dropdown */}
          <div className="relative" ref={langMenuRef}>
            <button
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-bg text-text hover:bg-[var(--customGray)] transition"
              onClick={() => setShowLangMenu((prev) => !prev)}
            >
              <span className="text-lg">{selectedLang.flag}</span>
              <span className="text-sm font-medium">{selectedLang.name}</span>
              <IoIosArrowDown
                size={16}
                className={`transition-transform ${showLangMenu ? "rotate-180" : ""
                  }`}
              />
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-1 w-44 bg-bg rounded-lg text-text shadow-lg z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleSelect(lang)}
                    className={`flex items-center gap-2 w-full px-3 py-2 text-left  ${selectedLang.code === lang.code ? "font-semibold" : ""
                      }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 🌗 Theme Toggle */}
          <button
            className="text-text p-2 rounded-full bg-bg hover:bg-[var(--customGray)] transition"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <TbSun size={20} /> : <TbMoon size={20} />}
          </button>

          {/* 👤 Profile Menu */}
          <Menu
            as="div"
            className="relative inline-block text-left hover:text-gradientTo sidebar_dropdown"
          >
            <div>
              <Menu.Button className="flex relative items-center w-full text-text active:text-gradientTo z-50">
                <div className="profile flex items-center ml-auto md:mr-10 mr-2">
                  <figure className="inline-block overflow-hidden rounded-full">
                    <OImage
                      src={user?.profilePic}
                      fallbackUrl="/images/user.png"
                      className="w-[40px] h-[40px] inline"
                      alt=""
                    />
                  </figure>
                  <small className="block text-sm ml-2 md:block hidden text-text">
                    {user?.ownerName}
                  </small>
                </div>
                <IoIosArrowDown className="ml-1" />
              </Menu.Button>
            </div>

            <Transition
              as={Fragment}
              enter="transition ease-out duration-10"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute z-10 text-left min-w-[200px] right-2 divide-y divide-gray-100 bg-bg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div>
                  <Menu.Item onClick={() => updatePageName("Edit profile")}>
                    {({ active }) => (
                      <Link
                        to="/profile"
                        className={`${active ? "bg-btnBg text-text " : "text-gray900"
                          } group flex w-full items-center px-4 py-2 text-sm gap-2`}
                      >
                        <LiaUserEditSolid size={20} />
                        Edit profile
                      </Link>
                    )}
                  </Menu.Item>
                  <Menu.Item onClick={() => updatePageName("Change password")}>
                    {({ active }) => (
                      <Link
                        to="/change-password"
                        className={`${active ? "bg-btnBg text-text " : "text-gray900"
                          } group flex w-full items-center px-4 py-2 text-sm gap-2`}
                      >
                        <TbPasswordUser size={20} />
                        Change password
                      </Link>
                    )}
                  </Menu.Item>
                </div>
                <div>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`${active ? "bg-btnBg text-text " : "text-gray900"
                          } group flex w-full items-center px-4 py-2 text-sm gap-2`}
                      >
                        <TbLogout2 size={20} />
                        Logout
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </header>
    </div>
  );
};

export default TopNavBar;
