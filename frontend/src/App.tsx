import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute, PublicOnlyRoute } from './components/RouteGuards';
import ChatPage from './pages/ChatPage';
import AppLayout from './layouts/AppLayout';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import GamesPage from './pages/GamesPage';
import LandingPage from './pages/LandingPage';
import LeaderboardPage from './pages/LeaderboardPage';
import LessonPage from './pages/LessonPage';
import LibraryPage from './pages/LibraryPage';
import LoginPage from './pages/LoginPage';
import MissionsPage from './pages/MissionsPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import RegisterPage from './pages/RegisterPage';
import RewardsPage from './pages/RewardsPage';
import SubjectPage from './pages/SubjectPage';
import LightningChallenge from './pages/games/LightningChallenge';
import MathChallenge from './pages/games/MathChallenge';
import MemoryGame from './pages/games/MemoryGame';
import QuizGame from './pages/games/QuizGame';

/** Definición de todas las rutas de la aplicación. */
export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registro" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/biblioteca" element={<LibraryPage />} />
            <Route path="/biblioteca/:subjectId" element={<SubjectPage />} />
            <Route path="/lecciones/:lessonId" element={<LessonPage />} />
            <Route path="/juegos" element={<GamesPage />} />
            <Route path="/juegos/relampago" element={<LightningChallenge />} />
            <Route path="/juegos/matematico" element={<MathChallenge />} />
            <Route path="/juegos/memoria" element={<MemoryGame />} />
            <Route path="/juegos/quiz" element={<QuizGame />} />
            <Route path="/misiones" element={<MissionsPage />} />
            <Route path="/recompensas" element={<RewardsPage />} />
            <Route path="/clasificacion" element={<LeaderboardPage />} />
            <Route path="/tutor" element={<ChatPage />} />
            <Route path="/perfil" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
