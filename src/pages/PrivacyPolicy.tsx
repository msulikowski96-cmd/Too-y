import React from 'react';

export function PrivacyPolicy() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-4xl mx-auto">
      <article className="prose prose-indigo max-w-none text-gray-700">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Polityka Prywatności i Plików Cookies</h1>
        <p className="text-sm text-gray-500 mb-8">Ostatnia aktualizacja: {new Date().toLocaleDateString()}</p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Wprowadzenie</h2>
          <p>
            Niniejsza Polityka Prywatności określa zasady przetwarzania danych użytkowników serwisu Tooły.pl.
            Szanujemy Twoją prywatność. Większość naszych narzędzi działa całkowicie po stronie przeglądarki klienta (Client-Side) i nie wymaga przesyłania ani gromadzenia wpisywanych tam danych na naszych serwerach.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Narzędzia i dane wprowadzane</h2>
          <p>
            Narzędzia udostępniane w serwisie (np. Licznik słów, Generator haseł, Konwerter znaków) działają w przeglądarce użytkownika. 
            <strong>Teksty wprowadzane w tych narzędziach nie są wysyłane z Twojego urządzenia do nas.</strong>  
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Pliki Cookies (Ciasteczka) i Reklamy AdSense</h2>
          <p>
            Wykorzystujemy pliki cookies podmiotów trzecich w celu wyświetlania reklam. 
            Współpracujemy z Google AdSense w zakresie monetyzacji serwisu.
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Google, jako dostawca zewnętrzny, wykorzystuje pliki cookie do wyświetlania reklam w naszej witrynie.</li>
            <li>Pliki cookie DART umożliwiają firmie Google i jej partnerom wyświetlanie użytkownikom konkretnych reklam na podstawie ich wizyt w naszej witrynie oraz innych witrynach w internecie.</li>
            <li>Użytkownicy mogą zrezygnować z używania plików cookie DART, odwiedzając stronę <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Polityki prywatności reklam Google i sieci partnerskiej</a>.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Logi serwera</h2>
          <p>
            Podczas korzystania z serwisu standardowe dane z przeglądarki użytkownika (jak adres IP, rodzaj przeglądarki, czas wizyty) mogą być automatycznie rejestrowane w logach systemowych przez operatorów hostingu lub sieci CDN używanych w celu zapewnienia dostępności strony.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Kontakt w sprawach prywatności</h2>
          <p>
            W przypadku jakichkolwiek pytań dotyczących prywatności, prosimy o kontakt poprzez zakładkę Kontakt.
          </p>
        </section>
      </article>
    </div>
  );
}
