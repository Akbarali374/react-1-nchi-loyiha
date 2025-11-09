import { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkmode")
      ? JSON.parse(localStorage.getItem("darkmode"))
      : true
  );

  localStorage.setItem("dataMOde", darkMode);
  return (
    <div className={darkMode ? "app active" : "app "}>
      <header>
        <nav>
          <div className="container">
            <div className="logo">
              <img src="./public/Logo.png" alt="" />
            </div>
            <ul className="links">
              <li>
                {" "}
                <a href="">About</a>
              </li>
              <li>
                <a href="">How it wor</a>k
              </li>
              <li>
                <a href="">Pricing</a>
              </li>
              <li>
                <a href="">Solution</a>
              </li>
              <li>
                <a href="">Features</a>
              </li>
            </ul>
            <div className="btns">
              <button
                onClick={() => {
                  setDarkMode(!darkMode);
                }}
              >
                {" "}
                dark
              </button>
              <button>login</button>
            </div>
          </div>
        </nav>
        <div className="hero">
          <div className="container">
            <div className="hero_info">
              <h1>
                Minimize your tabs. <br /> Find the trends!
              </h1>
              <p>
                Don’t let your computer memories consumes all of those browser{" "}
                <br />
                tabs. Findtrend let you gathers all of your favorite website{" "}
                <br />
                into one place.
              </p>

              <button>Get Started 🔥</button>
            </div>
            <div className="hero_img">
              <img src="./public/btn-hero-socmed.png" alt="" />
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className="section1">
          <div className="container">
            <h1>Open new tabs is sh*t </h1>

            <button>Findtrend - Elon Musk</button>
            <p>
              A solution for your browser tabs and don’t make your device get{" "}
              <br /> slower over time. Get ease and faster to discover a trend
              with just one tab.
            </p>
          </div>
        </section>
        <section className="section2">
          <div className="container">
            <h1>
              Findtrend helps you to increase your productivity and reduce your
              computer's memory load,<span> an application that can fulfill your daily
              browsing needs.</span>
            </h1>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
