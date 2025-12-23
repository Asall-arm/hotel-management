import { Routes, Route } from "react-router-dom";
import { RoomsPage } from "../components/page/RoomsPage";
import {AdminPage} from "../components/page/AdminPage";
import {HomePage} from "../components/page/HomePage";
import {AdminLoginPage} from "../components/page/AdminLoginPage/indedx";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/rooms" element={<RoomsPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/login" element={<AdminLoginPage />} />
    </Routes>
  );
};
