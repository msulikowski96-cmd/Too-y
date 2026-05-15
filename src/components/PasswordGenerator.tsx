import React, { useState } from 'react';
import { KeyRound, RefreshCw, Copy, Check } from 'lucide-react';

export function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let newPassword = "";
    for (let i = 0, n = charset.length; i < length; ++i) {
      newPassword += charset.charAt(Math.floor(Math.random() * n));
    }
    setPassword(newPassword);
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate initial password
  React.useEffect(() => {
    generatePassword();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
          <KeyRound size={20} />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Silny Generator Haseł</h2>
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between mb-6 border border-gray-100">
        <span className="font-mono text-xl text-gray-800 break-all">{password}</span>
        <button 
          onClick={copyToClipboard}
          className="ml-4 p-2 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors flex-shrink-0"
          title="Kopiuj do schowka"
        >
          {copied ? <Check size={20} className="text-emerald-600" /> : <Copy size={20} />}
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">Długość hasła: {length}</label>
          <input 
            type="range" 
            min="8" 
            max="64" 
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-1/2 accent-emerald-500"
          />
        </div>

        <button 
          onClick={generatePassword}
          className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <RefreshCw size={18} />
          Wygeneruj nowe hasło
        </button>
      </div>
    </div>
  );
}
