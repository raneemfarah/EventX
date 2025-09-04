import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sections/sidebar";
import Topbar from "./Sections/topbar";
import StatsCards from "./Sections/statsCards";
import SalesChart from "./Sections/salesChart";
import EngagementChart from "./Sections/engagementChart";
import LatestEvent from "./Sections/latestEvent";
import UpcomingEvents from "./Sections/upcomingEvents";
import Notifications from "./Sections/notifications";
import EventManagment from "../EventManagment/eventManagment";
import AddEvent from "../AddEvent/addEvent";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <main className="p-6 overflow-y-auto flex-1">
          <Routes>
            <Route
              index
              element={
                <div className="flex flex-col">
                  <Topbar />
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
                    <div className="col-span-3">
                      <StatsCards />
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow col-span-2">
                      <SalesChart />
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow">
                      <EngagementChart />
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow col-span-2">
                      <LatestEvent />
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow">
                      <UpcomingEvents />
                    </div>

                    <div className="bg-white rounded-lg p-4 shadow col-span-3">
                      <Notifications />
                    </div>
                  </div>
                </div>
              }
            />

            <Route path="manage-events" element={<EventManagment />} />
            <Route path="add-event" element={<AddEvent />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
