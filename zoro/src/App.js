import React from "react";
import CounterClass from "./components/Counter";
import CounterFunction from "./components/CounterFunction";
import ConditionalRender from "./components/ConditionalRender";
import StringLiteral from "./components/StringLiteral";
import CounterUseState from "./components/CounterUseState";
import FetchData from "./components/FetchData";

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

function App() {
  return (
    <div>
      <h1>
        My First CRA Components
      </h1>
      <CounterClass/>
      <CounterFunction/>
      <ConditionalRender/>
      <StringLiteral/>
      <CounterUseState/>
      <FetchData/>
    </div>
  );
}

export default App;