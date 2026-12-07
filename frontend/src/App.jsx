import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import { usePlacePath } from './hooks/usePlacePath'
import Dashboard from './pages/Dashboard'
import { Interviews, Study, Quizzes, Practice, Cohort } from './pages/Pages'
import { Resume, Analytics, Settings, Notifications } from './pages/ResumeAnalytics'
import './styles/app.css'

export default function App() {
  const { data, set, reset } = usePlacePath()
  if (!data)
    return (
      <div className="loading">
        <div className="brand-mark">P</div>
        <p>Loading PlacePath...</p>
      </div>
    )

  return (
    <BrowserRouter>
      <MainLayout profile={data.profile}>
        <Routes>
          <Route path="/" element={<Dashboard data={data} />} />
          <Route
            path="/interviews"
            element={
              <Interviews rows={data.interviews} setRows={(v) => set('interviews', v)} />
            }
          />
          <Route
            path="/study"
            element={
              <Study
                rows={data.sessions}
                setRows={(v) => set('sessions', v)}
                profile={data.profile}
              />
            }
          />
          <Route
            path="/quizzes"
            element={<Quizzes rows={data.quizzes} setRows={(v) => set('quizzes', v)} />}
          />
          <Route
            path="/resume"
            element={<Resume value={data.resume} setValue={(v) => set('resume', v)} />}
          />
          <Route
            path="/practice"
            element={<Practice rows={data.practices} setRows={(v) => set('practices', v)} />}
          />
          <Route
            path="/cohort"
            element={<Cohort rows={data.cohorts} setRows={(v) => set('cohorts', v)} />}
          />
          <Route path="/analytics" element={<Analytics data={data} />} />
          <Route
            path="/settings"
            element={
              <Settings
                value={data.profile}
                setValue={(v) => set('profile', v)}
                reset={reset}
              />
            }
          />
          <Route path="/notifications" element={<Notifications data={data} />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}
