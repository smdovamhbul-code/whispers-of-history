import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import { useState } from "react";

export default function LoginPage() {
    const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Giriş uğursuz oldu");
        return;
      }

      dispatch(
        setCredentials({
          user: data.user,
          token: data.token,
        })
      );

      alert("Uğurla daxil oldunuz!");
      window.location.href = "/";
    } catch (error) {
      alert("Serverlə əlaqə yaratmaq mümkün olmadı");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3eadb]">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-[#fffaf0] p-8 rounded-xl shadow-lg"
      >
        <h1 className="text-3xl font-serif text-center text-[#5b3928] mb-6">
          Whispers of History
        </h1>

        <h2 className="text-xl text-center mb-6 text-[#5b3928]">
          Daxil ol
        </h2>

        <label className="block mb-2">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
          placeholder="Email ünvanı"
          required
        />

        <label className="block mb-2">Şifrə</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded-lg mb-6"
          placeholder="Şifrəniz"
          required
        />

        <button
          type="submit"
          className="w-full bg-[#6b4632] text-white p-3 rounded-lg hover:bg-[#503322]"
        >
          Daxil ol
        </button>
      </form>
    </div>
  );
}