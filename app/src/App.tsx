import { Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { NotesPage } from "@/pages/NotesPage";
import { ProjectDetail } from "@/pages/ProjectDetail";
import { NoteDetail } from "@/pages/NoteDetail";
import { SkillDetailPage } from "@/pages/SkillDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/notes" element={<NotesPage />} />
      <Route path="/project/:id" element={<ProjectDetail />} />
      <Route path="/note/:id" element={<NoteDetail />} />
      <Route path="/skill/:id" element={<SkillDetailPage />} />
    </Routes>
  );
}

export default App;
