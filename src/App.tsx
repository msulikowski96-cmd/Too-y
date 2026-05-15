import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { WordCounterPage } from './pages/WordCounterPage';
import { PasswordGeneratorPage } from './pages/PasswordGeneratorPage';
import { CaseConverterPage } from './pages/CaseConverterPage';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { Terms } from './pages/Terms';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="narzedzia/licznik-slow" element={<WordCounterPage />} />
          <Route path="narzedzia/generator-hasel" element={<PasswordGeneratorPage />} />
          <Route path="narzedzia/konwerter-wielkosci-liter" element={<CaseConverterPage />} />
          <Route path="polityka-prywatnosci" element={<PrivacyPolicy />} />
          <Route path="regulamin" element={<Terms />} />
          <Route path="kontakt" element={<Contact />} />
        </Route>
      </Routes>
    </Router>
  );
}
