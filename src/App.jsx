
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import About from "./pages/About";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="tf-layout">

        <aside className="tf-sidebar">
          <div className="tf-brand">
            <span className="tf-logo">✓</span>
            <h2>TaskFlow</h2>
          </div>

          <p className="tf-menu-label">WORKSPACE</p>

          <nav className="tf-navigation">
            <NavLink to="/" end>
              <span>⌂</span> Dashboard
            </NavLink>

            <NavLink to="/tasks">
              <span>▣</span> My Tasks
            </NavLink>

            <NavLink to="/about">
              <span>ⓘ</span> About
            </NavLink>
          </nav>

          <div className="tf-sidebar-bottom">
            <div className="tf-profile">
              <div className="tf-avatar">V</div>
              <div>
                <strong>Varun</strong>
                <small>Workspace Member</small>
              </div>
            </div>
            <p>TaskFlow v2.0</p>
          </div>
        </aside>

        <main className="tf-main">
          <header className="tf-topbar">
            <div>
              <span className="tf-online-dot"></span>
              Your productivity workspace
            </div>
            <span className="tf-date">
              ✦ Stay productive
            </span>
          </header>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/about" element={<About />} />
          </Routes>

          <footer className="tf-footer">
            Made with ♥ using React · © 2026 TaskFlow
          </footer>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
