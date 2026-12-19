import { useEffect, useState } from "react";
import CodeOfConduct from "./pages/CodeOfConduct";
import { supabase } from "./lib/supabase";
import { Routes, Route, Navigate } from "react-router-dom";

import Welcome from "./pages/Welcome";
import Join from "./pages/Join";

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
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div>Loading Beyond...</div>;

  return (
    <Routes>
      <Route
        path="/join"
        element={session ? <Navigate to="/community" replace /> : <Join />}
      />
      
      <Route
  path="/"
  element={session ? <Navigate to="/community" replace /> : <Welcome />}
/>

      <Route
  path="/community"
  element={
    session ? <InteriorLayout /> : <Navigate to="/join" replace />
  }
>
        <Route index element={<Commons />} />
      </Route>

      <Route
  element={
    session ? <InteriorLayout /> : <Navigate to="/join" replace />
  }
>
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/inspiration" element={<Inspiration />} />
        <Route path="/questions" element={<DailyQuestions />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/founders" element={<FoundersDesk />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/partners" element={<Partnership />} />
        <Route path="/code-of-conduct" element={<CodeOfConduct />} />
        <Route path="/globe" element={<AroundTheGlobe />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;