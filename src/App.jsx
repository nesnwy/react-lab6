import StepCounter from "./StepCounter";
import Weather from "./Weather";
import DebouncedSearch from "./DebouncedSearch";

function App() {
  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        textAlign: "center",   
        display: "flex",
        flexDirection: "column",
        alignItems: "center",    
        gap: "30px" 
      }}
    >
      <h1>Лабораторна робота №6</h1>

      <div>
        <h2>Шагомер</h2>
        <StepCounter />
      </div>

      <hr style={{ width: "80%" }} />

      <div>
        <h2>Погода</h2>
        <Weather />
      </div>

      <hr style={{ width: "80%" }} />

      <div>
        <h2>useDebouncedInput()</h2>
        <DebouncedSearch />
      </div>
    </div>
  );
}

export default App;
