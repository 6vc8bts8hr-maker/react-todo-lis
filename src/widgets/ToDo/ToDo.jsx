import AddTaskForm from "/src/features/add-task";
import SearchTaskForm from "/src/features/search-task";
import TodoInfo from "/src/features/stats";
import {TodoList} from "/src/entities/todo";
import Button from "/src/shared/ui/Button";
import {useContext} from "react";
import {TasksContext} from "/src/entities/todo";
import styles from './todo.module.scss'

const ToDo = () => {
    const {firstIncompleteTaskRef} = useContext(TasksContext)

    return (
            <div className={styles.todo}>
                <h1 className={styles.title}>To Do List</h1>
                <AddTaskForm styles={styles} />
                <SearchTaskForm styles={styles}  />
                <TodoInfo styles={styles} />
                <Button onClick={() => {firstIncompleteTaskRef.current?.scrollIntoView({behavior: 'smooth'})}}>
                    <div style={{fontSize: 12}}>Show first incomplete task</div>
                </Button>
                <TodoList styles={styles}
                />
            </div>

    )
}

export default ToDo;