import { Link, useSearchParams } from 'react-router-dom'

const  Navbar = () =>  {

    const [searchParam] = useSearchParams();
    const todosData = searchParam.get("todos");
  return (
    <nav>
        <Link to="/" className={todosData === null ? " active": ""}>All</Link>
        <Link to="/?todos=active" className={todosData === "active" ? "active" : ""}> Active</Link>
        <Link to="/?todos=completed" className={todosData === "completed" ? "actiove" : ""}> Completed</Link>
    </nav>
  )
}

export default Navbar