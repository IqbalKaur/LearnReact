import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }
    return (
        <div>
            <h4>Counters that update together</h4>
            <MyButton count={count} onClick={handleClick} />
            <MyButton count={count} onClick={handleClick} />
        </div>
    );
}

function MyButton({count, onClick}) {   
    return (
        <button onClick={onClick}>
            Clicked {count} times
        </button>
    );
}