import React, { useState } from 'react';
import { Type } from 'lucide-react';

export function WordCounter() {
  const [text, setText] = useState('');

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const charNoSpacesCount = text.replace(/\s/g, '').length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <Type size={20} />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Licznik Słów i Znaków</h2>
      </div>
      
      <textarea
        className="w-full h-48 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
        placeholder="Wklej lub wpisz swój tekst tutaj..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-800">{wordCount}</div>
          <div className="text-sm text-gray-500 font-medium">Słów</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-800">{charCount}</div>
          <div className="text-sm text-gray-500 font-medium">Znaków</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-3xl font-bold text-gray-800">{charNoSpacesCount}</div>
          <div className="text-sm text-gray-500 font-medium">Znaków (bez spacji)</div>
        </div>
      </div>
    </div>
  );
}
