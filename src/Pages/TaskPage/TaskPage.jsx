import {useEffect, useState} from "react";
import { tasksAPI } from '/src/shared/api/tasks/index.js';
const TaskPage = (props) => {
    const {params} = props
    const taskId = params.id
    const [task, setTask] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setIsLoading(true);

        tasksAPI.getById(taskId)
            .then((taskData) => {
                setTask(taskData);
                setHasError(false);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [taskId]);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (hasError) {
        return (<div>Error</div>)
    }
    console.log("Данные в task:", task.title)

    return (
        <div>
            <h1>{task.title}</h1>
            <p>{task.isDone ? 'Task done!' : 'Task not done'}</p>
        </div>
    );
};

export default TaskPage;
