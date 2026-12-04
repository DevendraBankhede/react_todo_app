import { AddToDo } from "./components/addtodo"
import Todos from "./components/todos";
import Navbar from "./components/navbar";
import "./App.css";

export const App = () => {
  return (
    <main>
      <h1>TODO REACT + TYPESCRIPT</h1>
      <AddToDo/>
      <Todos />
      <Navbar />

    </main>
  )
}

export default App;