import React, { useState } from 'react';
import { Type, ArrowRightLeft } from 'lucide-react';

export function CaseConverter() {
  const [text, setText] = useState('');

  const toUpper = () => setText(text.toUpperCase());
  const toLower = () => setText(text.toLowerCase());
  const toTitle = () => setText(
    text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  );
  const toSentence = () => setText(
    text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase())
  );
  const clear = () => setText('');

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
          <ArrowRightLeft size={20} />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Konwerter Wielkości Liter</h2>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={toSentence} className="px-3 py-1.5 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors">Zdanie W Tym Stylu</button>
        <button onClick={toLower} className="px-3 py-1.5 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors">małe litery</button>
        <button onClick={toUpper} className="px-3 py-1.5 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors">WIELKIE LITERY</button>
        <button onClick={toTitle} className="px-3 py-1.5 text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors">Jak Tytuł</button>
        <button onClick={clear} className="px-3 py-1.5 text-sm font-medium bg-red-50 hover:bg-red-100 text-red-600 rounded-md transition-colors ml-auto">Wyczyść</button>
      </div>

      <textarea
        className="w-full h-48 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors resize-none"
        placeholder="Wklej tekst, który chcesz przekonwertować..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </div>
  );
}
