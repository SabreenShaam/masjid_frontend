import React from "react";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

// export default function Dashboard() {
//   const { user } = useAuth();

//   return (
//     <div className="flex bg-gray-100">

//       {/* Sidebar */}
//       <aside className="w-64 bg-white shadow-md p-5 hidden md:block">
//         <h2 className="text-xl font-bold mb-6">Masjid Admin</h2>

//         <nav className="space-y-3">
//           <Link to="/admin" className="block p-2 hover:bg-gray-200 rounded">
//             Dashboard
//           </Link>
//           <Link to="/admin/members" className="block p-2 hover:bg-gray-200 rounded">
//             Members
//           </Link>
//           <Link to="/admin/subscriptions" className="block p-2 hover:bg-gray-200 rounded">
//             Subscriptions
//           </Link>
//           <Link to="/admin/gallery" className="block p-2 hover:bg-gray-200 rounded">
//             Gallery
//           </Link>
//           <Link to="/admin/downloads" className="block p-2 hover:bg-gray-200 rounded">
//             Downloads
//           </Link>
//         </nav>
//       </aside>

//       <main className="flex-1 p-6">
//         {/* Header */}
//         <header className="flex justify-between mb-6">
//           <h1 className="text-2xl font-bold">Dashboard</h1>

//           <div className="bg-white px-4 py-2 rounded shadow">
//             <span className="font-semibold">Logged in as:</span> {user?.username}
//           </div>
//         </header>

//         {/* Dashboard Widgets */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//           <div className="bg-white p-6 rounded shadow">
//             <h2 className="text-lg font-bold">Total Members</h2>
//             <p className="text-3xl font-extrabold text-blue-600 mt-3">--</p>
//           </div>

//           <div className="bg-white p-6 rounded shadow">
//             <h2 className="text-lg font-bold">Pending Arrears</h2>
//             <p className="text-3xl font-extrabold text-red-500 mt-3">--</p>
//           </div>

//           <div className="bg-white p-6 rounded shadow">
//             <h2 className="text-lg font-bold">Monthly Income</h2>
//             <p className="text-3xl font-extrabold text-green-600 mt-3">--</p>
//           </div>

//         </div>

//         {/* Placeholder for upcoming charts */}
//         <div className="bg-white p-6 rounded shadow mt-6 h-64 flex items-center justify-center text-gray-500">
//           Charts & Analytics Coming Soon...
//         </div>
//       </main>
//     </div>
//   );
// }

export default function Dashboard() {
  return (
    <div>
      {/* Dashboard Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-bold">Total Members</h2>
          <p className="text-3xl font-extrabold text-blue-600 mt-3">--</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-bold">Pending Arrears</h2>
          <p className="text-3xl font-extrabold text-red-500 mt-3">--</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-bold">Monthly Income</h2>
          <p className="text-3xl font-extrabold text-green-600 mt-3">--</p>
        </div>

      </div>

      <div className="bg-white p-6 rounded shadow mt-6 h-64 flex items-center justify-center text-gray-500">
        Charts & Analytics Coming Soon...
      </div>
    </div>
  );
}
