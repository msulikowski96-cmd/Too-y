import React from 'react';
import { CaseConverter } from '../components/CaseConverter';
import { AdBanner } from '../components/AdBanner';

export function CaseConverterPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 flex flex-col gap-8">
        <div className="prose max-w-none text-gray-800">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">Konwerter Wielkości Liter</h1>
          <p className="mb-6">
            Narzędzie to bywa ratunkiem dla każdego, kto nieopatrznie włączył na klawiaturze przycisk CapsLock pisząc długi akapit artykułu, maila lub kodu. Nasz konwerter wielkości liter pozwala szybko poprawić i sformatować cały blok tekstowy bez konieczności redagowania i przepisywania go od nowa. 
          </p>
        </div>

        <CaseConverter />

        <AdBanner className="h-[250px]" />

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-bold mb-4">Dostępne konwersje formatowania</h2>
            
            <h3 className="text-xl font-semibold mt-4 mb-2">Zdanie W Tym Stylu (Sentence case)</h3>
            <p className="text-gray-600 mb-4">
              Konwerter analizuje kropki, znaki zapytania oraz wykrzykniki, aby wymusić automatyczne rozpoczęcie nowego zdania z Wielkiej litery, zachowując małe w dalszej części zdania. To domyślny sposób w jakim piszemy powieści i w jakim operujemy standardową gramatyką.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">małe litery (lowercase)</h3>
            <p className="text-gray-600 mb-4">
              Ujednolicenie znaków tak, żeby zneutralizować każde duże litery, np: <i>"NASZ TEKST"</i> zmieniony zostaje na <i>"nasz tekst"</i>.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">WIELKIE LITERY (UPPERCASE)</h3>
            <p className="text-gray-600 mb-4">
              Przydatne bardzo rzadko w standardowym druku (jest to format potocznie utożsamiany z "krzyczeniem" w internecie), aczkolwiek często wykorzystywany przez programistów języków opartych na SQL lub do formatowania stałych w kodzie.
            </p>
            
            <h3 className="text-xl font-semibold mt-4 mb-2">Pierwsza Wielka Litera (Title Case / Capitalized)</h3>
            <p className="text-gray-600 mb-4">
              W ten sposób bardzo często formatuje się Tytuły Artykułów W Tabelach Anglosaskich Wydawnictw bądź nazywa funkcje i zmienne. Przekształca każdy pierwszy znak słowa na Duży. 
            </p>
          </article>
        </div>
      </div>

      <aside className="flex flex-col gap-6">
        <div className="sticky top-24">
          <AdBanner className="h-[600px] mb-6" />
        </div>
      </aside>
    </div>
  );
}
