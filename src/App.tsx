import EmailForm from "./components/EmailForm";

export default function App() {
  return (
    <div className="w-screen min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        AutoU - Classificação de E-mails
      </h1>

      <EmailForm />
    </div>
  );
}
