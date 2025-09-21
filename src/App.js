import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatisticsPage from "./pages/StatisticsPage";
import RedirectPage from "./pages/RedirectPage";

function App() {
  return (
    <Router>
      {/* Navigation */}
      <nav style={{ padding: "10px", background: "#eee" }}>
        <a href="/" style={{ marginRight: "15px" }}>Shortener</a>
        <a href="/stats">Statistics</a>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<ShortenerPage />} />
        <Route path="/stats" element={<StatisticsPage />} />
        <Route path="/:shortcode" element={<RedirectPage />} />
      </Routes>
    </Router>
  );
}

export default App;
