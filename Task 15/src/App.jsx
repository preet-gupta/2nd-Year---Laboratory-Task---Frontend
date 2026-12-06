import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="page">
      <h1>Welcome to Home Page</h1>
      <p>This is the Home page of our React application.</p>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <h1>About Us</h1>
      <p>We are learning React Router and client-side routing.</p>
    </div>
  );
}

function Blog() {
  return (
    <div className="page">
      <h1>Our Blog</h1>
      <p>Welcome to our blog page. Explore our latest articles.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <nav>
          <h2>My Website</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/blog">Blog</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;