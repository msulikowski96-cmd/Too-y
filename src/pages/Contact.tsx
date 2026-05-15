import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';

export function Contact() {
  const [sent, setSent] = useState(false);

  // Zabezpieczenie przed wysłaniem formularza - na froncie to i tak tylko wizualizacja
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <Mail size={24} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Kontakt z administracją</h1>
      </div>
      
      <p className="text-gray-600 mb-8">
        Znalazłeś błąd w działaniu narzędzia? Chcesz nawiązać współpracę, albo masz pomysł na nowy moduł w serwisie? Wypełnij poniższy formularz.
      </p>

      {sent ? (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100 font-medium">
          Wiadomość została wysłana poprawnie. Odezwiemy się najszybciej jak to możliwe!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Twój adres e-mail</label>
            <input 
              type="email" 
              id="email" 
              required
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="adres@email.com"
            />
          </div>
          
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Temat</label>
            <input 
              type="text" 
              id="subject" 
              required
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="np. Błąd w liczniku słów"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Treść wiadomości</label>
            <textarea 
              id="message" 
              required
              rows={5}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
              placeholder="Opisz tu swój problem, prośbę lub ofertę..."
            />
          </div>

          <button 
            type="submit"
            className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Send size={18} />
            Wyślij wiadomość
          </button>
        </form>
      )}

      <div className="mt-12 pt-8 border-t border-gray-100">
        <h3 className="font-semibold text-gray-900 mb-2">Inne formy kontaktu</h3>
        <p className="text-gray-600 text-sm">
          Możesz również napisać do nas bezpośrednio na e-mail: <a href="mailto:kontakt@tooly.pl" className="text-blue-600 hover:underline">kontakt@tooly.pl</a>
        </p>
      </div>
    </div>
  );
}
