export default function Navbar() {
  return (
    <div className="w-full h-16 bg-white border-b shadow flex items-center px-4 justify-between">
      <h1 className="text-xl font-semibold">Panel Administrativo</h1>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        className="text-red-600 font-semibold"
      >
        Cerrar sesión
      </button>
    </div>
  );
}