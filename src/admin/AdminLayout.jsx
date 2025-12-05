import React, { useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const AdminLayout = () => {
  const { user, isSignedIn } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSignedIn || user?.primaryEmailAddress?.emailAddress !== "admin@gmail.com") {
      navigate("/"); // redirect to home for non-admin
    }
  }, [isSignedIn, user]);

  return (
    <div className="flex bg-[#0b0b0d] text-white min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-black/60 border-r border-gray-800 p-5 flex flex-col gap-6">
        <div className="flex flex-col items-center">
          <img
            src="https://i.pravatar.cc/80"
            className="h-16 w-16 rounded-full mb-2"
          />
          <p className="font-semibold">Admin Panel</p>
        </div>

        <div className="flex flex-col gap-2">
          <NavLink to="/admin">Dashboard</NavLink>
          <NavLink to="/admin/add-shows">Add Shows</NavLink>
          <NavLink to="/admin/list-shows">List Shows</NavLink>
          <NavLink to="/admin/list-bookings">List Bookings</NavLink>
        </div>
      </div>

      <div className="flex-1 p-10">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
