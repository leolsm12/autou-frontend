import { useState } from "react";
import ResponseDisplay from "./ResponseDisplay";

interface ApiResponse {
  classificacao: {
    categoria: string;
    motivo: string;
  };
  resposta: string;
}

export default function EmailForm() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    if (file) formData.append("file", file);
    if (text) formData.append("text", text);

    try {
      const response = await fetch("http://localhost:8000/process-email/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        console.error("Erro na API:", response.statusText);
        setLoading(false);
        return;
      }

      const data: ApiResponse = await response.json();
      setResult(data);
      // Limpar formulário
      setFile(null);
      setText("");
      // Se quiser, também pode resetar o input file visualmente:
      (document.getElementById("fileInput") as HTMLInputElement).value = "";
    } catch (error) {
      console.error("Erro ao enviar:", error);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      {/* Aqui substituímos o form antigo pelo seu novo form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow-lg">
        <label className="flex flex-col gap-2 text-gray-700 font-medium">
          Texto do email:
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Digite o conteúdo do email aqui..."
          />
        </label>

        <label className="flex flex-col gap-2 text-gray-700 font-medium">
          Ou selecione um arquivo PDF/TXT:
          <input
            id="fileInput"
            type="file"
            accept=".pdf,.txt"
            onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
            className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </label>

        <button
          type="submit"
          className="bg-blue-500 text-white p-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-200"
        >
          {loading ? "Processando..." : "Enviar"}
        </button>
      </form>

      {result && <ResponseDisplay result={result} />}
    </div>
  );
}
