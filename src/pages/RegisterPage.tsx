import { useState } from "react";
import { useRegisterMutation } from "../store/apiSlice";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [register, { isLoading }] = useRegisterMutation();

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await register({ name, email, password }).unwrap();

      alert("Qeydiyyat uğurla tamamlandı!");

      setName("");
      setEmail("");
      setPassword("");
    } catch {
      alert("Qeydiyyat zamanı xəta baş verdi.");
    }
  }

  return (
    <div className="min-h-screen bg-[#f3eadb] flex items-center justify-center p-6">
      <form
        onSubmit={handleRegister}
        className="bg-[#fffaf0] w-full max-w-md p-8 rounded-xl shadow-lg"
      >
        <h1 className="text-3xl font-serif text-[#5b3928] mb-6 text-center">
          Qeydiyyat
        </h1>

        <input
          type="text"
          placeholder="Ad və soyad"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border border-[#d8c4a8] p-3 rounded-lg mb-4"
        />

        <input
          type="email"
          placeholder="E-poçt"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-[#d8c4a8] p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Şifrə (ən azı 6 simvol)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full border border-[#d8c4a8] p-3 rounded-lg mb-6"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#6b4632] text-white p-3 rounded-lg hover:bg-[#503322] disabled:opacity-50"
        >
          {isLoading ? "Qeydiyyat edilir..." : "Qeydiyyatdan keç"}
        </button>
      </form>
    </div>
  );
}