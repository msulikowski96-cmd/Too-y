import React from 'react';
import { PasswordGenerator } from '../components/PasswordGenerator';
import { AdBanner } from '../components/AdBanner';

export function PasswordGeneratorPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 flex flex-col gap-8">
        <div className="prose max-w-none text-gray-800">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">Silny Generator Haseł Online</h1>
          <p className="mb-6">
            W dobie ciągłych ataków hakerskich używanie haseł takich jak "123456" lub "qwerty" to proszenie się o kłopoty. Nasz generator haseł online pozwala na tworzenie silnych, kryptograficznie skomplikowanych ciągów znaków. Wystarczy kilka kliknięć, by uzyskać hasło, którego złamanie zajęłoby komputerom tysiące lat.
          </p>
        </div>

        <PasswordGenerator />

        <AdBanner className="h-[250px]" />

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <article className="prose max-w-none">
            <h2 className="text-2xl font-bold mb-4">Dlaczego potrzebujesz silnego hasła?</h2>
            
            <p className="text-gray-600 mb-4">
              Twoje konta pocztowe, bankowe i profile w mediach społecznościowych w dzisiejszych czasach trzymają niemal cały twój dobytek intelektualny i finansowy. Używanie dla każdego profilu osobnego, potężnego hasła to żelazna zasada numer jeden w zakresie cyberbezpieczeństwa.
            </p>

            <h3 className="text-xl font-semibold mt-4 mb-2">Cechy idealnego hasła:</h3>
            <ul className="list-disc pl-6 text-gray-600 mb-4">
              <li><strong>Długość:</strong> Minimum to 12 znaków, zalecamy jednak 16-24 jeśli konto nie wymusza ręcznego wpisywania i możesz zapisać hasło w menedżerze.</li>
              <li><strong>Złożoność:</strong> Powinno używać kombinacji małych i wielkich liter, cyfr i znaków interpunkcyjnych (takich jak ! @ # $ %).</li>
              <li><strong>Brak logiki:</strong> Hasło nie powinno być "do wymyślenia" – żadnych dat urodzenia, imion psa czy pospolitych słów ze słownika (tzw. dictionary attack).</li>
            </ul>

            <h2 className="text-2xl font-bold mt-8 mb-4">Gdzie zapisywać wygenerowane hasła?</h2>
            <p className="text-gray-600 mb-4">
              Gdy generujesz unikalne ciągi o długości np. 20 znaków nie oczekujemy od Ciebie ich nauki na pamięć. Do takich celów najlepiej sprawdza się dedykowany menedżer haseł (np. Bitwarden, 1Password czy KeePass). Zapamiętujesz tylko jedno dłuuugie Hasło Główne (Master Password), a resztę programu zarządzania zostawiasz oprogramowaniu.
            </p>
            
            <h2 className="text-2xl font-bold mt-8 mb-4">Najczęściej Zadawane Pytania (FAQ)</h2>
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800">1. Czy nowo generowane hasło trafia do internetu?</h4>
              <p className="text-gray-600 text-sm">Nie. Hasło jest tworzone lokalnie na Twoim urządzeniu za pomocą języka JavaScript używając pseudolosowych wzorów matematycznych. Nie jest ono odsyłane do serwerów po wygenerowaniu, dlatego w przypadku jego zapomnienia po zamknięciu strony jego odzyskanie jest niemożliwe.</p>
            </div>
            <div className="mb-4">
              <h4 className="font-semibold text-gray-800">2. Czy menedżery haseł wbudowane w przeglądarkę są bezpieczne?</h4>
              <p className="text-gray-600 text-sm">Hasła Google Chrome i Apple iCloud Keychain dla podstawowych użytkowników są dobrym startem i rozwiązaniem ogólnie uznawanym za relatywnie bezpieczne, jednak specjaliści od SecOps (Security Operations) powszechnie zalecają stosowanie niezależnych agregatorów dla większej izolacji haseł względem codziennych działań przeglądarki.</p>
            </div>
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
