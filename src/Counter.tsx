import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './slices/counterSlice';

function Counter() {
    const dispatch = useDispatch();

    const counter = useSelector((state: any) => {
        return state.counter;
    });
    console.log(counter);
    return (
        <div>
            <h1>Counter : {counter.value}</h1>
            <button onClick={() => dispatch(increment(({})))}>Increment</button>
            <button onClick={() => dispatch(decrement(({})))}>Decrement</button>
            <button onClick={() => dispatch(reset(({})))}>Reset</button>
        </div>
    )
}

export default Counter;