import { useState, type FormEvent } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import { useLoginMutation } from "../store/apiSlice";

export default function LoginPage() {
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const data = await login({ email, password }).unwrap();

      dispatch(
        setCredentials({
          user: data.user,
          token: data.token,
        })
      );

      alert("Uğurla daxil oldunuz!");
      window.location.href = "/";
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      alert("Daxil olmaq mümkün olmadı. Email və şifrəni yoxlayın.");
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
          disabled={isLoading}
          className="w-full bg-[#6b4632] text-white p-3 rounded-lg hover:bg-[#503322] disabled:opacity-50"
        >
          {isLoading ? "Gözləyin..." : "Daxil ol"}
        </button>
      </form>
    </div>
  );
}