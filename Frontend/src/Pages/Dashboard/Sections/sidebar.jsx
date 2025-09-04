import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../../Contexts/authContext";
import {
  FiHome,
  FiSettings,
  FiUsers,
  FiBarChart2,
  FiGrid,
  FiLogOut,
  FiMessageSquare,
} from "react-icons/fi";

export default function Sidebar() {
  const { logout } = useContext(AuthContext);

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-2 px-2 py-1 rounded 
     ${isActive ? "text-green-400 font-bold" : "hover:text-green-400"}`;

  return (
    <aside className="w-64 md:w-42 bg-[#111111] text-white flex flex-col min-h-screen">
      <div className="p-4 text-lg font-bold border-b border-gray-700">
        EventX Studio
      </div>
      <nav className="flex-1 p-4 space-y-4 text-sm">
        <div className="mb-4">
          <NavLink
            to="/add-event"
            className="flex items-center gap-3 p-3 rounded-xl bg-[#1a1a1a] hover:bg-[#222] transition"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-[#c1ff72] text-white text-xl font-bold">
              +
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-medium">Add Quick Event</span>
              <span className="text-xs text-gray-400">Events</span>
            </div>
          </NavLink>
        </div>

        <NavLink to="/" className={linkClasses}>
          <FiHome /> Dashboard
        </NavLink>
        <NavLink to="/manage-events" className={linkClasses}>
          <FiGrid /> Manage Events
        </NavLink>
        <NavLink to="/attendees" className={linkClasses}>
          <FiUsers /> Attendee Insights
        </NavLink>
        <NavLink to="/analytics" className={linkClasses}>
          <FiBarChart2 /> Analytics & Reports
        </NavLink>

        <hr className="border-gray-700" />

        <NavLink to="/support" className={linkClasses}>
          <FiMessageSquare /> Contact Support
        </NavLink>
        <NavLink to="/settings" className={linkClasses}>
          <FiSettings /> Settings
        </NavLink>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="flex items-center gap-2 hover:text-red-400 w-full text-left"
        >
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
}
