import Homepage from './home.jsx';
import Accounts from './accounts.jsx'
import Coolfts from './cool.jsx';
import React from 'react';
//importing the BrowserRouter will enable us to navigate between pages
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';

function App() {

   const navLinks = [
    { name: "Home", path: "/" },
    { name: "Accounts", path: "/accounts.jsx" },
    { name: "Cool fts", path: "/cool.jsx" },
  ];
  //giving each link with a name and setting a path.
  //the path tells the program which page to go to when the corresponding link is clicked

  return (
    <Router>
      <nav className="navbar">
        <ul>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link to={link.path}>{link.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/accounts.jsx" element={<Accounts name="Saladin" age={25} position={true}/>} />
        <Route path="/cool.jsx" element={<Coolfts />} />
      </Routes>

    </Router>
  );
}

export default App
