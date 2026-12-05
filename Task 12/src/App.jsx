import HelloWorld from "./HelloWorld";
import "./App.css";

function App() {

    let name = "Preet Gupta";
    let age = 19;
    let a = 10;
    let b = 20;

    return (
        <div className="container">

            <h1>My First React Application</h1>

            <HelloWorld />

            <h2>Dynamic Expressions in JSX</h2>

            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Sum: {a + b}</p>
            <p>Multiplication: {a * b}</p>
            <p>Current Year: {new Date().getFullYear()}</p>

        </div>
    );
}

export default App;