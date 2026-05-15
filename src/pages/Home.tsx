import React from 'react';
import { Link } from 'react-router-dom';
import { Type, KeyRound, ArrowRightLeft } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';

export function Home() {
  return (
    <div>
      <section className="mb-8 hidden sm:block">
        <AdBanner className="h-[90px]" />
      </section>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
          Darmowe narzędzia online
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Zbiór przydatnych, szybkich i darmowych narzędzi uruchamianych w Twojej przeglądarce. Całe przetwarzanie tekstu odbywa się lokalnie - nigdy nie wysyłamy Twoich danych na żadne serwery zewnętrze.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        
        {/* Tool Card 1 */}
        <Link to="/narzedzia/licznik-slow" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow group">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg mb-4 group-hover:bg-blue-100 transition-colors">
            <Type size={28} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Licznik Słów i Znaków</h2>
          <p className="text-gray-500 text-sm flex-grow">
            Błyskawicznie sprawdzaj ilość słów, znaków i znaków bez spacji. Niezbędne narzędzie dla copywriterów, studentów i redaktorów.
          </p>
          <span className="text-blue-600 text-sm font-semibold mt-4 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Użyj narzędzia &rarr;
          </span>
        </Link>

        {/* Tool Card 2 */}
        <Link to="/narzedzia/generator-hasel" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow group">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg mb-4 group-hover:bg-emerald-100 transition-colors">
            <KeyRound size={28} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Silny Generator Haseł</h2>
          <p className="text-gray-500 text-sm flex-grow">
            Generuj bezpieczne, trudne do złamania hasła kryptograficzne o długości aż do 64 znaków. Bądź bezpieczny w sieci.
          </p>
          <span className="text-emerald-600 text-sm font-semibold mt-4 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Użyj narzędzia &rarr;
          </span>
        </Link>
        
        {/* Tool Card 3 */}
        <Link to="/narzedzia/konwerter-wielkosci-liter" className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow group">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg mb-4 group-hover:bg-purple-100 transition-colors">
            <ArrowRightLeft size={28} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Konwerter Wielkości Liter</h2>
          <p className="text-gray-500 text-sm flex-grow">
            Zmień tekst na WIELKIE LITERY, małe litery, Kapitalizację Tytułową lub Zdanie w tym stylu. Proste i darmowe narzędzie.
          </p>
          <span className="text-purple-600 text-sm font-semibold mt-4 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Użyj narzędzia &rarr;
          </span>
        </Link>

      </div>

      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Dlaczego warto wybrać Tooły.pl?</h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">1</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Prywatność i Bezpieczeństwo</h3>
              <p className="text-gray-600 text-sm mt-1">Wszystkie narzędzia tekstowe (licznik słów, konwerter liter) działają po stronie przeglądarki klienta. Żadne teksty nie są przesyłane na nasze serwery.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">2</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Zawsze Darmowe</h3>
              <p className="text-gray-600 text-sm mt-1">Nasze narzędzia są w 100% darmowe. Utrzymujemy projekt dzięki nienachalnym reklamom z Google AdSense.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">3</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Szybkość Działania</h3>
              <p className="text-gray-600 text-sm mt-1">Brak zbędnych animacji i zapytań o bazy danych. Wchodzisz i od razu korzystasz z narządzia. Oszczędzasz swój czas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
