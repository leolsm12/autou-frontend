interface Props {
  result: {
    classificacao: {
      categoria: string;
      motivo: string;
    };
    resposta: string;
  };
}

export default function ResponseDisplay({ result }: Props) {
  return (
    <div className="mt-6 p-6 border rounded-lg shadow-lg bg-white w-full max-w-xl mx-auto">
       <h2 className="text-2xl font-bold mb-4 text-blue-700">Classificação</h2>
       <div className="mb-4 p-4 bg-gray-100 rounded-lg border border-gray-300 text-gray-800">
        <p>
          <strong>Categoria:</strong>{" "}
          <span className="text-blue-600 font-semibold">
           {result.classificacao.categoria}
          </span>
        </p>
        <p>
          <strong>Motivo:</strong>{" "}
          <span className="text-gray-700">{result.classificacao.motivo}</span>
        </p>
      </div>

      <h2 className="text-2xl font-bold mb-4 text-green-700">Resposta sugerida</h2>
      <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-green-500 shadow-inner whitespace-pre-line text-gray-800">
        {result.resposta}
      </div>
    </div>

  );
}
