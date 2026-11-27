import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "./Logo";
import {
  Search,
  LogOut,
  KeyRound,
  BookOpen,
  Users,
  GraduationCap,
  PlusCircle,
  MessageSquare,
  BarChart3,
  Layers,
  Menu,
  X,
  Shield,
  Video,
  Home,
  Newspaper,
  PhoneCall,
  LogIn,
  UserPlus,
  Compass,
} from "lucide-react";

export const Navbar = ({ onOpenChat }) => {
  const { user, isAdmin, isFaculty, isStudent, logout } = useAuth();
  const navigate = useNavigate();

  // Unified responsive sidebar state for all users (triggered at <= 1240px)
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setUserDropdownOpen(false);
    setSidebarOpen(false);
    logout();
    navigate("/login");
  };

  const getChangePasswordPath = () => {
    if (isAdmin) return "/adminHome/changePassword";
    if (isFaculty) return "/facultyHome/changePassword";
    return "/studentHome/changePassword";
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSidebarOpen(false);
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Nav link active class for desktop top nav
  const getNavLinkClass = ({ isActive }) =>
    `font-semibold text-xs tracking-wider uppercase transition-colors px-3 py-2 rounded-md ${isActive
      ? "text-sky-700 bg-sky-50 font-bold border-b-2 border-sky-600"
      : "text-slate-700 hover:text-sky-600 hover:bg-slate-50"
    }`;

  // Nav link active class for slide-out sidebar
  const getSidebarLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${isActive
      ? "bg-sky-600 text-white shadow-sm"
      : "text-slate-300 hover:text-white hover:bg-slate-800/80"
    }`;

  // ----------------------------------------------------
  // DESKTOP NAVIGATION LINKS (> 1240px)
  // ----------------------------------------------------
  const renderPublicLinks = () => (
    <>
      <NavLink to="/" className={getNavLinkClass}>
        HOME
      </NavLink>
      <NavLink to="/login" className={getNavLinkClass}>
        LOGIN
      </NavLink>
      <NavLink to="/courses" className={getNavLinkClass}>
        COURSES
      </NavLink>
      <NavLink to="/news" className={getNavLinkClass}>
        NEWS
      </NavLink>
      <NavLink to="/contact" className={getNavLinkClass}>
        CONTACT US
      </NavLink>
    </>
  );

  const renderAdminLinks = () => (
    <>
      <NavLink to="/adminHome/facultyDetails" className={getNavLinkClass}>
        FACULTYDETAILS
      </NavLink>
      <NavLink to="/adminHome/studentDetails" className={getNavLinkClass}>
        STUDENTDETAILS
      </NavLink>
      <NavLink to="/adminHome/courseDetails" className={getNavLinkClass}>
        COURSEDETAILS
      </NavLink>
      <NavLink to="/adminHome/addCourse" className={getNavLinkClass}>
        ADD COURSE
      </NavLink>
      <NavLink to="/adminHome/lessons" className={getNavLinkClass}>
        MANAGE LESSONS
      </NavLink>
      <NavLink to="/adminHome/reports" className={getNavLinkClass}>
        REPORTS
      </NavLink>
      {onOpenChat && (
        <button
          onClick={onOpenChat}
          className="flex items-center gap-1 font-semibold text-xs tracking-wider uppercase text-slate-700 hover:text-sky-600 hover:bg-slate-50 px-3 py-2 rounded-md transition"
        >
          <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
          CHAT
        </button>
      )}
    </>
  );

  const renderStudentLinks = () => (
    <>
      <NavLink to="/studentHome/viewCourseByStudent" className={getNavLinkClass}>
        REQUEST FOR COURSE
      </NavLink>
      <NavLink to="/studentHome/viewRequest" className={getNavLinkClass}>
        VIEW REQUEST
      </NavLink>
      <NavLink to="/studentHome/ownCourse" className={getNavLinkClass}>
        OWN COURSE
      </NavLink>
      {onOpenChat && (
        <button
          onClick={onOpenChat}
          className="flex items-center gap-1 font-semibold text-xs tracking-wider uppercase text-slate-700 hover:text-sky-600 hover:bg-slate-50 px-3 py-2 rounded-md transition"
        >
          <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
          GROUP CHAT
        </button>
      )}
    </>
  );

  const renderFacultyLinks = () => (
    <>
      <NavLink to="/facultyHome" end className={getNavLinkClass}>
        MY COURSES
      </NavLink>
      <NavLink to="/facultyHome/addCourse" className={getNavLinkClass}>
        ADD COURSE
      </NavLink>
      <NavLink to="/facultyHome/lessons" className={getNavLinkClass}>
        MANAGE LESSONS
      </NavLink>
      <NavLink to="/facultyHome/students" className={getNavLinkClass}>
        STUDENTS
      </NavLink>
      {onOpenChat && (
        <button
          onClick={onOpenChat}
          className="flex items-center gap-1 font-semibold text-xs tracking-wider uppercase text-slate-700 hover:text-sky-600 hover:bg-slate-50 px-3 py-2 rounded-md transition"
        >
          <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
          GROUP CHAT
        </button>
      )}
    </>
  );

  // ----------------------------------------------------
  // SIDEBAR NAVIGATION LINKS (<= 1240px)
  // ----------------------------------------------------
  const renderSidebarLinks = () => {
    if (!user) {
      return (
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Main Navigation
          </p>
          <NavLink to="/" onClick={() => setSidebarOpen(false)} className={getSidebarLinkClass}>
            <Home className="w-4 h-4 text-sky-400" />
            <span>Home</span>
          </NavLink>
          <NavLink to="/courses" onClick={() => setSidebarOpen(false)} className={getSidebarLinkClass}>
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>All Courses</span>
          </NavLink>
          <NavLink to="/news" onClick={() => setSidebarOpen(false)} className={getSidebarLinkClass}>
            <Newspaper className="w-4 h-4 text-sky-400" />
            <span>News & Updates</span>
          </NavLink>
          <NavLink to="/contact" onClick={() => setSidebarOpen(false)} className={getSidebarLinkClass}>
            <PhoneCall className="w-4 h-4 text-sky-400" />
            <span>Contact Us</span>
          </NavLink>
        </div>
      );
    }

    if (isAdmin) {
      return (
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Admin Management
          </p>
          <NavLink
            to="/adminHome/facultyDetails"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <Users className="w-4 h-4 text-sky-400" />
            <span>Faculty Details</span>
          </NavLink>
          <NavLink
            to="/adminHome/studentDetails"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <GraduationCap className="w-4 h-4 text-sky-400" />
            <span>Student Details</span>
          </NavLink>
          <NavLink
            to="/adminHome/courseDetails"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>Course Details</span>
          </NavLink>
          <NavLink
            to="/adminHome/addCourse"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <PlusCircle className="w-4 h-4 text-sky-400" />
            <span>Add Course</span>
          </NavLink>
          <NavLink
            to="/adminHome/lessons"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <Video className="w-4 h-4 text-sky-400" />
            <span>Manage Lessons</span>
          </NavLink>
          <NavLink
            to="/adminHome/reports"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <BarChart3 className="w-4 h-4 text-sky-400" />
            <span>Reports</span>
          </NavLink>
          {onOpenChat && (
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                onOpenChat();
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition text-left cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-sky-400" />
              <span>Community Chat</span>
            </button>
          )}
        </div>
      );
    }

    if (isFaculty) {
      return (
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
            Faculty Teaching Studio
          </p>
          <NavLink to="/facultyHome" end onClick={() => setSidebarOpen(false)} className={getSidebarLinkClass}>
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>My Courses</span>
          </NavLink>
          <NavLink
            to="/facultyHome/addCourse"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <PlusCircle className="w-4 h-4 text-sky-400" />
            <span>Add Course</span>
          </NavLink>
          <NavLink
            to="/facultyHome/lessons"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <Video className="w-4 h-4 text-sky-400" />
            <span>Manage Lessons</span>
          </NavLink>
          <NavLink
            to="/facultyHome/students"
            onClick={() => setSidebarOpen(false)}
            className={getSidebarLinkClass}
          >
            <Users className="w-4 h-4 text-sky-400" />
            <span>Enrolled Students</span>
          </NavLink>
          {onOpenChat && (
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                onOpenChat();
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition text-left cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-sky-400" />
              <span>Group Chat</span>
            </button>
          )}
        </div>
      );
    }

    // Student
    return (
      <div className="space-y-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">
          Student Learning
        </p>
        <NavLink
          to="/studentHome/viewCourseByStudent"
          onClick={() => setSidebarOpen(false)}
          className={getSidebarLinkClass}
        >
          <Compass className="w-4 h-4 text-sky-400" />
          <span>Request For Course</span>
        </NavLink>
        <NavLink
          to="/studentHome/viewRequest"
          onClick={() => setSidebarOpen(false)}
          className={getSidebarLinkClass}
        >
          <Layers className="w-4 h-4 text-sky-400" />
          <span>View Request</span>
        </NavLink>
        <NavLink
          to="/studentHome/ownCourse"
          onClick={() => setSidebarOpen(false)}
          className={getSidebarLinkClass}
        >
          <GraduationCap className="w-4 h-4 text-sky-400" />
          <span>Own Course</span>
        </NavLink>
        {onOpenChat && (
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              onOpenChat();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition text-left cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-sky-400" />
            <span>Group Chat</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Sidebar Toggle Button (active at <= 1240px) + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="responsive-sidebar-toggle hidden items-center gap-2 p-2 sm:px-3 sm:py-2 rounded-xl bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 font-bold text-xs transition border border-slate-200 cursor-pointer shadow-xs"
              title="Open Navigation Sidebar"
            >
              <Menu className="w-5 h-5 text-sky-600" />
              {/* <span className="hidden sm:inline">Menu</span> */}
            </button>

            <Logo
              to={
                isAdmin
                  ? "/adminHome/addCourse"
                  : isFaculty
                    ? "/facultyHome"
                    : isStudent
                      ? "/studentHome/viewCourseByStudent"
                      : "/"
              }
            />
          </div>

          {/* Center: Desktop Navigation Links (> 1240px) */}
          <nav className="responsive-desktop-nav items-center space-x-1 xl:space-x-2">
            {!user && renderPublicLinks()}
            {user && isAdmin && renderAdminLinks()}
            {user && isFaculty && renderFacultyLinks()}
            {user && isStudent && renderStudentLinks()}
          </nav>

          {/* Right Side: Quick search (desktop only for non-admin) & User Avatar */}
          <div className="flex items-center gap-3">
            {/* Search Input for Desktop (> 1240px) */}
            {!isAdmin && (
              <div className="responsive-desktop-search">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-3 pr-9 py-1.5 text-xs bg-slate-100 hover:bg-slate-50 focus:bg-white border border-slate-300 rounded-full w-36 lg:w-44 focus:w-52 transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-sky-700"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}

            {/* Clickable User Avatar Icon with Dropdown */}
            {user ? (
              <div className="relative pl-2 border-l border-slate-200" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center justify-center p-1 rounded-full hover:ring-2 hover:ring-sky-200 transition focus:outline-none select-none cursor-pointer group"
                  title={`${user.name} (${user.role})`}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-white font-bold flex items-center justify-center text-sm uppercase shadow-sm ring-2 ring-sky-100 group-hover:scale-105 transition-transform">
                    {user.name.charAt(0)}
                  </div>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 rounded-t-2xl">
                      <p className="text-xs font-bold text-slate-800 truncate">{user.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                      <span className="inline-block mt-1 text-[9px] uppercase font-extrabold tracking-wider text-sky-700 bg-sky-100/70 px-2 py-0.5 rounded">
                        {user.role} Portal
                      </span>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      <Link
                        to={getChangePasswordPath()}
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 hover:text-sky-700 hover:bg-sky-50 rounded-xl transition"
                      >
                        <KeyRound className="w-4 h-4 text-sky-600" />
                        Change Password
                      </Link>

                      <div className="border-t border-slate-100 my-1"></div>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer text-left"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2 rounded-xl transition shadow-xs"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 1240px RESPONSIVE MEDIA QUERY CSS                     */}
      {/* ---------------------------------------------------- */}
      <style>{`
        @media (max-width: 1240px) {
          .responsive-desktop-nav {
            display: none !important;
          }
          .responsive-desktop-search {
            display: none !important;
          }
          .responsive-sidebar-toggle {
            display: inline-flex !important;
          }
        }
        @media (min-width: 1241px) {
          .responsive-desktop-nav {
            display: inline-flex !important;
          }
          .responsive-desktop-search {
            display: block !important;
          }
          .responsive-sidebar-toggle {
            display: none !important;
          }
        }
      `}</style>

      {/* ---------------------------------------------------- */}
      {/* UNIFIED SLIDE-OUT SIDEBAR FOR ALL ROLES (<= 1240px)   */}
      {/* ---------------------------------------------------- */}
      <>
        {/* Dark Backdrop */}
        <div
          className={`fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 transition-opacity duration-300 ${sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar Panel */}
        <aside
          className={`fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-slate-900 text-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          {/* 1. Sidebar Top Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center text-white font-black text-sm shadow-sm">
                L
              </div>
              <div>
                <h3 className="font-bold text-xs tracking-wide text-white uppercase">
                  LearnEase Pro
                </h3>
                <span className="text-[10px] text-sky-400 font-semibold block">
                  {user ? `${user.role.toUpperCase()} PORTAL` : "E-LEARNING PLATFORM"}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              title="Close Sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2. User Info Section (if logged in) */}
          {user && (
            <div className="p-4 border-b border-slate-800/80 bg-slate-950/40 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-white font-bold flex items-center justify-center text-sm uppercase shadow-sm ring-2 ring-sky-400/30">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white truncate">{user.name}</div>
                <div className="text-[11px] text-slate-400 truncate">{user.email}</div>
                <span className="inline-block mt-0.5 text-[9px] uppercase font-bold text-sky-300 bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800">
                  {user.role}
                </span>
              </div>
            </div>
          )}

          {/* 3. Search Bar Inside Sidebar */}
          <form onSubmit={handleSearchSubmit} className="p-4 border-b border-slate-800">
            <div className="relative">
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/90 text-white placeholder-slate-400 pl-9 pr-4 py-2 rounded-xl text-xs border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </form>

          {/* 4. Role Navigation Links */}
          <div className="flex-1 overflow-y-auto p-4">{renderSidebarLinks()}</div>

          {/* 5. Bottom Account Actions (Change Password, Logout or Login) */}
          <div className="p-4 border-t border-slate-800 bg-slate-950/80 space-y-1.5">
            {user ? (
              <>
                <Link
                  to={getChangePasswordPath()}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/70 transition"
                >
                  <KeyRound className="w-4 h-4 text-sky-400" />
                  <span>Change Password</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition text-left cursor-pointer"
                >
                  <LogOut className="w-4 h-4 text-rose-400" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-xl transition text-center"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl transition text-center border border-slate-700"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Register</span>
                </Link>
              </div>
            )}
          </div>
        </aside>
      </>
    </header>
  );
};

export default Navbar;
