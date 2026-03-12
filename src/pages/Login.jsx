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

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleLogin() {
    setError("");

    if (!form.email || !form.password) {
      setError("Todos los campos son obligatorios");
      return;
    }

    try {
      const res = await api.post("/login", form);

      // guardar token
      localStorage.setItem("token", res.data.token);

      // redirigir al dashboard
      navigate("/products");
    } catch (err) {
      setError("Credenciales incorrectas");
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center">Iniciar Sesión</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          <Input
            name="email"
            placeholder="Correo"
            onChange={handleChange}
          />

          <Input
            name="password"
            placeholder="Contraseña"
            type="password"
            onChange={handleChange}
          />
          <Button className="w-full" onClick={handleLogin}>
            Entrar
          </Button>

          <Button variant="outline" className="w-full" onClick={() => navigate('/register')}>
            Registrarse
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}