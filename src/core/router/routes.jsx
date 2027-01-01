import { Route, Routes } from "react-router-dom";
import CategoryPage from "@core/pages/CategoryPage.jsx";
import HomePage from "@core/pages/HomePage.jsx";
import InvitationPage from "@core/pages/InvitationPage.jsx";
import TemplateRoute from "./TemplateRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/invitation/:slug" element={<InvitationPage />} />
      <Route path="/:categoryId/:templateId" element={<TemplateRoute />} />
      <Route path="/:categoryId" element={<CategoryPage />} />
    </Routes>
  );
}