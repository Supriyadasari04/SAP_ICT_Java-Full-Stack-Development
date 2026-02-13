import './App.css'

function App() {
  const name = "Chinnu";
  return (
    <div className = "container">
      <div className="balloons">
        <span className="balloon b1"></span>
        <span className="balloon b2"></span>
        <span className="balloon b3"></span>
        <span className="balloon b4"></span>
        <span className="balloon b5"></span>
      </div>
      <div className = "card">
        <h1>Happy Birthday, {name}!</h1>
        <p>Wishing you a day filled with love, laughter, and cake.</p>
        <p className="name">- From Supriya</p>
      </div>
    </div> 
  );
}

export default App