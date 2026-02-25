import { useState } from "react";
import "./App.css";

function App() {
  const [inputTemp, setInputTemp] = useState("");
  const [unit, setUnit] = useState("c");
  const [results, setResults] = useState({});

  const convertTemperature = () => {
    let temp = parseFloat(inputTemp);

    if (isNaN(temp)) {
      alert("Please enter a valid number!");
      return;
    }

    let celsius, fahrenheit, kelvin;

    if (unit === "c") {
      celsius = temp;
      fahrenheit = (temp * 9) / 5 + 32;
      kelvin = temp + 273.15;
    } else if (unit === "f") {
      fahrenheit = temp;
      celsius = ((temp - 32) * 5) / 9;
      kelvin = celsius + 273.15;
    } else if (unit === "k") {
      kelvin = temp;
      celsius = temp - 273.15;
      fahrenheit = (celsius * 9) / 5 + 32;
    }

    setResults({
      celsius: celsius.toFixed(2),
      fahrenheit: fahrenheit.toFixed(2),
      kelvin: kelvin.toFixed(2),
    });
  };

  return (
    <div className="page">

      {/* Top-left fixed logo + text */}
      <div className="top-logo">
        <img src="/icon (1).png" alt="logo" className="logo-circle" />
        <span>Temperature Converter</span>
      </div>

      {/* Center container */}
      <div className="container">
        <h2>Convert Temperature</h2>

        <input
          type="number"
          placeholder="Enter temperature"
          value={inputTemp}
          onChange={(e) => setInputTemp(e.target.value)}
        />

        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="c">Celsius</option>
          <option value="f">Fahrenheit</option>
          <option value="k">Kelvin</option>
        </select>

        <button onClick={convertTemperature}>Convert</button>

        {results.celsius !== undefined && (
          <div className="result-box">
            <p><b>Celsius:</b> {results.celsius} °C</p>
            <p><b>Fahrenheit:</b> {results.fahrenheit} °F</p>
            <p><b>Kelvin:</b> {results.kelvin} K</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
