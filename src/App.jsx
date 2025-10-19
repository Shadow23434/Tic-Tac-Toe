import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GameScreen from "./pages/GameScreen";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game" element={<GameScreen />} />
      </Routes>
    </Router>
  );
}

export default App;
