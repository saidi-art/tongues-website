import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DialProvider } from './context/DialContext'
import { LayoutShell } from './components/LayoutShell'
import { HomePage } from './pages/HomePage'
import { HowRankingWorksPage } from './pages/HowRankingWorksPage'
import { LaunchDetailPage } from './pages/LaunchDetailPage'
import { SearchPage } from './pages/SearchPage'
import { StubContentPage } from './pages/StubContentPage'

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
            <Route path="week" element={<StubContentPage title="This week's launches" body="Week list shell — API pending." />} />
            <Route path="privacy" element={<StubContentPage title="Privacy" body="Privacy policy shell — legal copy pending." />} />
            <Route path="contact" element={<StubContentPage title="Contact and takedowns" body="Contact shell — form pending." />} />
            <Route
              path="about"
              element={<StubContentPage title="About Tongues" body="About shell — matches PNG 17 in next pass." />}
            />
            <Route
              path="launch/:id/original"
              element={<StubContentPage title="Original page" body="Translated page stub — Phase 1." />}
            />
            <Route
              path="launch/:id/translated"
              element={<StubContentPage title="Translated page" body="Translated page stub — Phase 1." />}
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DialProvider>
  )
}