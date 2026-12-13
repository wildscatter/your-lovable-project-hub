import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

export const AppContent = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => <BrowserRouter><AppContent /></BrowserRouter>;

export default App;
