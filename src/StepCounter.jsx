import { useState } from "react";

function StepCounter() {
  const [steps, setSteps] = useState(0);

  return (
    <div>
      <h2>Кроки: {steps}</h2>
      <button onClick={() => setSteps(steps + 1)}>+1</button>
      <button onClick={() => setSteps(steps - 1)}>-1</button>
    </div>
  );
}

export default StepCounter;
