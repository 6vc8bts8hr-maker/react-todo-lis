import TodoItem from "/src/entities/todo/ui/ToDo-Item/TodoItem.jsx";
import {memo, useContext} from "react";
import {TasksContext} from "/src/entities/todo/model/TasksContext.jsx";

const TodoList = ({styles}) => {
    const {
        tasks, filteredTasks,
    } = useContext(TasksContext);

    const has_tasks = tasks?.length > 0;
    const isEmpty = filteredTasks?.length === 0;
    if (!has_tasks ) return (<div className={styles.emptyMessage}>No tasks now</div>)
    if (has_tasks && isEmpty) return (<div className={styles.emptyMessage}>Кот не допущен к управлению тудушкой</div>)
    return (
        <ul className={styles.list}>
            {(filteredTasks ?? tasks).map((task) => (
                <TodoItem
                    className={styles.item}
                    key={task.id}
                    {...task}
                />
            ))}
        </ul>)
}

export default memo(TodoList)