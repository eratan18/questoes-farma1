import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [value, setValue] = useState("");
  const [type, setType] = useState("email");
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await axios.post("/api/auth/forgot", { value, type });
    setMsg(res.data.message);
  }

  return (
    <div className="max-w-md mx-auto py-12">
      <h2 className="text-2xl font-bold mb-4">Recuperar senha</h2>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <div>
          <label className="block font-medium mb-2">E-mail ou Telefone</label>
          <select value={type} onChange={e => setType(e.target.value)} className="border p-2 w-full mb-2">
            <option value="email">E-mail</option>
            <option value="phone">Telefone</option>
          </select>
          <input type="text" value={value} onChange={e => setValue(e.target.value)} className="border p-2 w-full" required/>
        </div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full">Enviar código</button>
      </form>
      {msg && <div className="mt-6 text-green-600">{msg}</div>}
    </div>
  );
}