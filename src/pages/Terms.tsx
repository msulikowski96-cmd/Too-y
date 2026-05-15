import React from 'react';

export function Terms() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto">
      <article className="prose prose-indigo max-w-none text-gray-700">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Regulamin Serwisu</h1>
        <p className="text-sm text-gray-500 mb-8">Obowiązuje od: {new Date().toLocaleDateString()}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Postanowienia ogólne</h2>
          <p>
            Wykorzystywanie serwisu Tooły.pl oznacza akceptację niniejszego Regulaminu. Serwis jest udostępniany "tak jak jest" (as is) bez żadnych jawnych lub domniemanych gwarancji. Właścicielem serwisu oraz podmiotem udostępniającym wymienione w nim narzędzia jest podmiot zarządzający domeną Tooły.pl.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Zasady korzystania z usług</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Narzędzia ze strony Tooły.pl są darmowe zarówno do celów prywatnych, jak i komercyjnych.</li>
            <li>Zabrania się użytkowania skryptu serwisu do celów niedozwolonych lub celowego obciążania ewentualnej warstwy serwerowej atakami typu DDoS.</li>
            <li>Zastrzegamy prawo do aktualizacji, wycofania lub blokady dostępności całości lub części narzędzi w każdym momencie.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Wyłączenie odpowiedzialności</h2>
          <p>
            Mimo dołożenia wszelkich starań nie gwarantujemy całkowitej, matematycznej lub merytorycznej zgodności z oczekiwaniami co do funkcjonowania narzędzi.
            Odpowiedzialność wygenerowania hasła lub poprawności danych podanych przez liczniki spoczywa włącznie z oceną ryzyka użytkownika.
            Serwis nie ponosi odpowiedzialności za szkody powstałe w wyniku ewentualnych rozbieżności, lub utraty zabezpieczeń wynikających na skutek złego funkcjonowania algorytmów.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Linki do stron trzecich</h2>
          <p>
            Strona może zawierać banery z sieci reklamowej. Akcje realizowane po kliknięciu polecanych reklam AdSense nie są pod naszą kontrolą administracyjną.
          </p>
        </section>

      </article>
    </div>
  );
}
