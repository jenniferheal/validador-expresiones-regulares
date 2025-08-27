import { useState } from 'react'
import './index.css' // Tailwind v4

function App() {
  const [values, setValues] = useState({
    celular: "",
    gmail: "",
    curp: "",
    rfc: "",
    ip: "",
    password: ""
  });

  const [results, setResults] = useState({});
  const [validated, setValidated] = useState(false);

  const regex = {
    celular: /^\d{10}$/,
    gmail: /^[a-zA-Z0-9][a-zA-Z0-9._%+-]*@gmail\.com$/i,
    curp: /^[A-Z]{1}[AEIOU]{1}[A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HM]{1}[A-Z]{2}[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]{2}$/,
    rfc: /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/,
    ip: /^((25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.)){3}(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  };

  const labels = {
    celular: "Celular",
    gmail: "gmail",
    curp: "CURP",
    rfc: "RFC",
    ip: "IP",
    password: "Contraseña",
  };

  const validate = () => {
    const newResults = {};
    for (let key in values) {
      newResults[key] = regex[key].test(values[key]);
    }
    setResults(newResults);
    setValidated(true);
  };

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    // si editas de nuevo, ocultamos el estado hasta que revalides
    setValidated(false);
  };

  return (
  <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center p-4">
    <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6 sm:p-8">
      <h1 className="text-3xl font-extrabold text-center text-slate-800 mb-2">
        Validador de Datos
      </h1>

      <div className="space-y-5">
        {Object.keys(values).map((field) => {
          const ok = results[field];
          return (
            <div key={field} className="flex flex-col gap-1">
              <label className="capitalize font-medium text-slate-700">
                {labels[field]}
              </label>

              <div className="flex items-center gap-3">
                <input
                  type="text"
                  name={field}
                  placeholder={labels[field]}
                  value={values[field]}
                  onChange={handleChange}
                  className={`flex-1 px-3 py-2 rounded-lg border text-slate-800
                              focus:outline-none focus:ring-2 focus:ring-blue-500
                              ${validated
                                ? ok
                                  ? 'border-green-500'
                                  : 'border-red-500'
                                : 'border-gray-300'
                              }`}
                />

                {validated && (
                  <div
                    className={`min-w-28 text-right text-sm font-semibold
                                ${ok ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {ok ? '✅ Válido' : '❌ Inválido'}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={validate}
        className="mt-7 w-[calc(100%-2rem)] bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold text-center hover:bg-blue-700 transition-colors"
      >
        Validar
      </button>

    </div>
  </div>
);

}

export default App;
