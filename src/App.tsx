import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { Layout } from './components/Layout';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CreateWorkoutPage } from './pages/CreateWorkoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SchedulePage } from './pages/SchedulePage';
import { WorkoutDetailsPage } from './pages/WorkoutDetailsPage';
import { WorkoutsPage } from './pages/WorkoutsPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="workouts" element={<WorkoutsPage />} />
          <Route path="workouts/new" element={<CreateWorkoutPage />} />
          <Route path="workouts/:workoutId" element={<WorkoutDetailsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;