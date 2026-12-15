import { Routes, Route, Navigate } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Join from "./pages/Join";
import Login from "./pages/Join";

import {
  InteriorLayout,
  Commons,
  GalleryPage,
  Journal,
  Inspiration,
  DailyQuestions,
  CalendarPage,
  FoundersDesk,
  AboutUs,
  AroundTheGlobe,
  Partnership,
} from "./pages/Interior";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/join" element={<Join />} />
      <Route path="/login" element={<Login />} />

      <Route path="/community" element={<InteriorLayout />}>
        <Route index element={<Commons />} />
      </Route>

      <Route element={<InteriorLayout />}>
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/inspiration" element={<Inspiration />} />
        <Route path="/questions" element={<DailyQuestions />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/founders" element={<FoundersDesk />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/partners" element={<Partnership />} />
        <Route path="/globe" element={<AroundTheGlobe />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;