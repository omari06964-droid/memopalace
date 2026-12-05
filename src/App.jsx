import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import PalaceDetail from "./pages/PalaceDetail.jsx";
import Quiz from "./pages/Quiz.jsx";
import How from "./pages/How.jsx";
import { PalaceProvider } from "./PalaceContext.jsx";

function App() {
  return (
    <PalaceProvider>
      <div className="app">
        <Header />
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/palace/:id" element={<PalaceDetail />} />
            <Route path="/quiz/:id" element={<Quiz />} />
            <Route path="/how" element={<How />} />
            <Route path="*" element={<p className="empty">This page does not exist.</p>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </PalaceProvider>
  );
}

export default App;