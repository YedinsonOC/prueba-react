import "./App.css";
import Saludo from './components/Saludo';



function App() {
  return (
    <>
      <main className="p-6 flex  justify-center">
        <Saludo/>
        <h1 className="text-xl font-extrabold text-green-700">Catalogo SENA</h1>
        <p className="text-slate-600">Proyecto base listo 🚀</p>
      </main>
      <footer className="text-xl font-extrabold text-green-700 flex justify-center">
        ADSO 3314621 · CADPH Garzón
      </footer>
    </>
  );
}

export default App;

// import { useState } from 'react'
// import reactLogo from './assets/hero.png'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <div>
// //         <a href="https://vite.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }

// // export default App

// function App() {
//   return (
//     <main>
//       <h1>Catálogo de cursos ADSO</h1>
//     </main>
//   );
// }
// export default App;