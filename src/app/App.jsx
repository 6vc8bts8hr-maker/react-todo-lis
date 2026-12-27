import TasksPages from '/src/Pages/TasksPage'
import TaskPage from "/src/Pages/TaskPage";
import Router from "./routing"
import './styles'
const App = () => {

    const routes = {
        '/': TasksPages,
        '/tasks/:id': TaskPage,
        '*': () => <div>404 PAGE NOT FOUND</div>
    }
    return (
        <Router routes={routes}></Router>
    )
}
export default App
