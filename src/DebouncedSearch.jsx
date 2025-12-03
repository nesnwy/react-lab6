import { useState } from "react";
import { useDebouncedInput } from "./useDebouncedInput";

function DebouncedSearch() {
  const [text, setText] = useState("");
  const debounced = useDebouncedInput(text, 600);

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введіть текст..."
      />

      <p>Введено: {text}</p>
      <p>Після дебаунса: {debounced}</p>
    </div>
  );
}

export default DebouncedSearch;
