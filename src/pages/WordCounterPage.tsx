import React from 'react';
import { WordCounter } from '../components/WordCounter';
import { AdBanner } from '../components/AdBanner';

export function WordCounterPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 flex flex-col gap-8">
        <div className="prose max-w-none text-gray-800">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">Internetowy Licznik Słów i Znaków</h1>
          <p className="mb-6">
            Zastanawiasz się, ile słów liczy Twój tekst? Czy przekroczyłeś limit znaków dla posta na Twitterze, Facebooku lub eseju na studia? Nasz darmowy kalkulator słów natychmiast pomoże Ci rozwiązać ten problem. Wklej swój artykuł w pole poniżej, aby otrzymać precyzyjną statystykę. 
          </p>
        </div>

        <WordCounter />

        <AdBanner className="h-[250px]" />

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-bold mb-4">Do czego przyda Ci się licznik słów?</h2>
            
            <h3 className="text-xl font-semibold mt-4 mb-2">Dla Copywriterów i Twórców Treści</h3>
            <p className="text-gray-600 mb-4">
              Optymalizacja pod kątem wyszukiwarek (SEO) często wymaga artykułów o określonej długości. Najlepsze teksty blogowe liczą zwykle od 1000 do 2500 słów. Nasze narzędzie pozwala Ci na ciągłe monitorowanie tej objętości w locie.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">Dla Studentów i Nauczycieli</h3>
            <p className="text-gray-600 mb-4">
              Eseje, wypracowania i prace dyplomowe zazwyczaj posiadają ścisłe ramy dotyczące liczby słów (np. "Napisz esej na 500 słów"). Z naszym licznikiem upewnisz się, że dokładnie spełniasz wymogi formalne bez doliczania ręcznego każdego wyrazu.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">Limity znaków w mediach społecznościowych</h3>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li><strong>Twitter (X):</strong> Limit to 280 znaków (lub więcej w wersji premium).</li>
              <li><strong>Instagram:</strong> Zwykle około 2200 znaków w opisie pod zdjęciem.</li>
              <li><strong>Facebook:</strong> Pozwala na długie wpisy do ponad 63 tys. znaków, jednak idealne posty to około 40-80 znaków.</li>
              <li><strong>SMS:</strong> Klasyczna wiadomość tekstowa to 160 znaków (bez polskich znaków).</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Najczęściej Zadawane Pytania (FAQ)</h2>
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800">1. Czy ten licznik przechowuje moje teksty?</h4>
              <p className="text-gray-600 text-sm">Nie, absolutnie! Całe przetwarzanie tekstu ma miejsce lokalnie w pamięci RAM Twojej przeglądarki. Twoje dane nigdzie nie są wysyłane ani zapisywane, co gwarantuje pełną poufność, przydatną np. przy zliczaniu znaków z listów motywacyjnych czy poufnych umów prawnych.</p>
            </div>
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800">2. Czym różni się ilość "znaków" od "znaków bez spacji"?</h4>
              <p className="text-gray-600 text-sm">Norma edytorska lub zlecenia translatorskie zazwyczaj oparte są o znak ze spacjami (zns). Czasami jednak systemy wymagają wprowadzania tekstu, gdzie spacje są ignowowane i o tym też łatwo się poinformować za sprawą naszej trzeciej zakładki wynikowej narzędzia.</p>
            </div>
          </article>
        </div>
      </div>

      <aside className="flex flex-col gap-6">
        <div className="sticky top-24">
          <AdBanner className="h-[600px] mb-6" />
          <AdBanner className="h-[250px]" />
        </div>
      </aside>
    </div>
  );
}
