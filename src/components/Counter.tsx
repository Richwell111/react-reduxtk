import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../state/store";
import { increment, decrement, incrementByAmount, incrementAsync } from "../state/counter/counterSlice";

const Counter = () => {
  const { value, loading } = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch<AppDispatch>();

  const handleAsyncIncrement = () => {
    dispatch(incrementAsync(5)); // increment by 5 asynchronously
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {value}</h2>

      {loading && <p>Loading...</p>} {/* shows while async is pending */}

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(incrementByAmount(5))}>Increment by 5</button>
        <button onClick={handleAsyncIncrement}>Increment Async by 5</button>
      </div>
    </div>
  );
};

export default Counter;
