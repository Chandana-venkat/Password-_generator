

import { useRef, useState, useCallback } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    let characters = letters;

    if (includeNumbers) characters += numbers;
    if (includeSymbols) characters += symbols;

    let generatedPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(
        Math.random() * characters.length
      );

      generatedPassword += characters[randomIndex];
    }

    setPassword(generatedPassword);
  }, [length, includeNumbers, includeSymbols]);

  const copyPassword = useCallback(() => {
    if (password) {
      navigator.clipboard.writeText(password);
      alert("Password Copied!");
      passwordRef.current?.select();
    }
  }, [password]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">

      <div className="bg-white p-5 rounded-xl shadow-md w-80 h-fit mt-10">

        <h1 className="text-xl font-bold text-center mb-4">
          Password Generator
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            ref={passwordRef}
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Generated password"
            className="border border-gray-300 rounded-lg p-2 w-full outline-none"
          />

          <button
            onClick={copyPassword}
            className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600"
          >
            Copy
          </button>
        </div>

        <button
          onClick={generatePassword}
          className="bg-green-500 text-white p-2 rounded-lg w-full mb-4 hover:bg-green-600"
        >
          Generate Password
        </button>

        <div className="mb-3">
          <label className="text-sm font-medium">
            Password Length: {length}
          </label>

          <input
            type="range"
            min="4"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex justify-between text-sm mb-2">
          <label>
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            {" "}Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />
            {" "}Symbols
          </label>
        </div>

      </div>
    </div>
  );
}

export default App;
