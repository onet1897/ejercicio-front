import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import api from "@/api/axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleRegister() {
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Todos los campos son obligatorios");
      return;
    }

    setLoading(true);
    try {
      await api.post("/register", form);
      // redirect to login
      navigate("/login");
    } catch (err) {
      console.error(err);
      setError("Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center">Registrarse</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          <Input name="name" placeholder="Nombre" onChange={handleChange} />

          <Input name="email" placeholder="Correo" onChange={handleChange} />

          <Input name="password" placeholder="Contraseña" type="password" onChange={handleChange} />

          <Button className="w-full" onClick={handleRegister} disabled={loading}>
            {loading ? "Registrando..." : "Crear cuenta"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
