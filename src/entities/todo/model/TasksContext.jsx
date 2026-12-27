import {createContext, useMemo} from "react";
import {useTask} from "./useTask.js";
import {useIncompleteFileTasksScroll} from "./useIncompleteFileTasksScroll.js";

export const TasksContext = createContext({})

export const TasksProvider = (props) => {
    const {children} = props

    const {
        tasks,
        filteredTasks,
        deleteAllTasks,
        deleteTask,
        toggleTask,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappearingTaskId, appearingTaskId
    } = useTask()

    const {firstIncompleteTaskRef, firstIncompleteTaskId} = useIncompleteFileTasksScroll(tasks)

    const value = useMemo(() => ({
        tasks,
        filteredTasks,
        deleteAllTasks,
        deleteTask,
        toggleTask,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId,
        firstIncompleteTaskRef,
        firstIncompleteTaskId
    } ), [
        tasks,
        filteredTasks,
        deleteAllTasks,
        deleteTask,
        toggleTask,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappearingTaskId,
        appearingTaskId,
        firstIncompleteTaskRef,
        firstIncompleteTaskId
    ])

    return (
        <TasksContext.Provider
            value={value}>
            {children}
            </TasksContext.Provider>)
}