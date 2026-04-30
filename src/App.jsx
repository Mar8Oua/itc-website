
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Board from "./components/Board";
import Team from "./components/Team";
import Events from "./components/Events";
import Statistics from "./components/Statistics";
import Projects from "./components/Projects";
import FAQ from "./components/FAQ";

function App() {
  return (
    <>
      <Header />
      <div id="Home"><Home /></div>
      <div id="About"><About /></div>
      <div id="Board"><Board /></div>
      <div id="Team"><Team /></div>
      <div id="Events"><Events /></div>
      <div id="Statistics"><Statistics /></div>
      <div id="Projects"><Projects /></div>
      <div id="FAQ"><FAQ /></div>
    </>
  );
}

export default App;