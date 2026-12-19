import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Sistema de Exames Laboratoriais</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition cursor-pointer"
        >
          Sair
        </button>
      </div>

      <nav className="grid gap-4 sm:grid-cols-3">
        <Link
          to="/agendamentos"
          className="p-4 bg-white shadow rounded-lg hover:bg-gray-100"
        >
          Agendamentos
        </Link>
        <Link
          to="/exames"
          className="p-4 bg-white shadow rounded-lg hover:bg-gray-100"
        >
          Exames agendados
        </Link>
        <Link
          to="/reagendamentos"
          className="p-4 bg-white shadow rounded-lg hover:bg-gray-100"
        >
          Reagendar exames
        </Link>
      </nav>
    </div>
  );
}
