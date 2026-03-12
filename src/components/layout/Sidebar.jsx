import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-4">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>

      <nav className="space-y-3">
        <Link className="block p-2 hover:bg-gray-700 rounded" to="/products">
          Productos
        </Link>

        <Link className="block p-2 hover:bg-gray-700 rounded" to="/profile">
          Perfil
        </Link>
      </nav>
    </div>
  );
}