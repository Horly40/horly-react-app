import { useState } from 'react';
import Button from './Button';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white p-4 rounded shadow-md text-center">
      <h2 className="text-xl font-bold mb-2">Counter: {count}</h2>
      <div className="space-x-2">
        <Button onClick={() => setCount(count + 1)}>Increment</Button>
        <Button variant="secondary" onClick={() => setCount(count - 1)}>Decrement</Button>
        <Button variant="danger" onClick={() => setCount(0)}>Reset</Button>
      </div>
    </div>
  );
}

export default Counter;