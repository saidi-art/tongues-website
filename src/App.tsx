import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DialProvider } from './context/DialContext'
import { LayoutShell } from './components/LayoutShell'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { HowRankingWorksPage } from './pages/HowRankingWorksPage'
import { PricingPage } from './pages/PricingPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { LaunchDetailPage } from './pages/LaunchDetailPage'
import { TranslatedLaunchPage } from './pages/TranslatedLaunchPage'
import { SearchPage } from './pages/SearchPage'
import { StubContentPage } from './pages/StubContentPage'
import { WeekPage } from './pages/WeekPage'

export default function App() {
  return (
    <DialProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<LayoutShell footerVariant="full" />}>
            <Route index element={<HomePage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="launch/:id" element={<LaunchDetailPage />} />
            <Route path="how-ranking-works" element={<HowRankingWorksPage />} />
            <Route path="week" element={<WeekPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="contact" element={<StubContentPage title="Contact and takedowns" body="Contact shell — form pending." />} />
            <Route path="about" element={<AboutPage />} />
            <Route
              path="launch/:id/original"
              element={<StubContentPage title="Original page" body="Translated page stub — Phase 1." />}
            />
            <Route path="launch/:id/translated" element={<TranslatedLaunchPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DialProvider>
  )
}