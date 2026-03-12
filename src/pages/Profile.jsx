import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import api from "@/api/axios";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchUser() {
      try {
        let res;
        try {
          res = await api.get("/profile");
        } catch (err) {
          if (err.response && err.response.status === 404) {
            res = await api.get("/me");
          } else {
            throw err;
          }
        }

        if (mounted) setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchUser();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <DashboardLayout>
      <h2 className="text-2xl font-bold">Perfil</h2>

      {loading ? (
        <p className="mt-4">Cargando...</p>
      ) : user ? (
        <div className="mt-4 space-y-2">
          <p>
            <span className="font-semibold">Nombre: </span>
            <span>{user.name ?? user.full_name ?? user.username}</span>
          </p>
          <p>
            <span className="font-semibold">Correo: </span>
            <span>{user.email}</span>
          </p>
        </div>
      ) : (
        <p className="mt-4">No se pudo cargar la información del usuario.</p>
      )}
    </DashboardLayout>
  );
}
