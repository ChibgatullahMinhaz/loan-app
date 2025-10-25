import { Suspense } from "react";
import Sidebar from "./Components/Sidebar/Sidebar";
import { Outlet } from "react-router";
import Navbar from "./shared/Navbar";

function App() {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="md:w-64 md:shrink-0">
        <Sidebar />
      </aside>

      {/* Main area: Navbar + Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar spans only the remaining width */}
        <Navbar />

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-3 bg-white space-y-4">
          <Suspense fallback={<p>Loading....</p>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

export default App;
