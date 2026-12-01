import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";

function App() {
  return <BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePage />}/>
    <Route path="/about" element={<AboutPage />}/>
    <Route path="/blog" element={<BlogPage />}/>
  </Routes>
  </BrowserRouter>;
}

export default App;
