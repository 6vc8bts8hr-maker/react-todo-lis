import {useCallback, useEffect, useMemo, useRef, useState, useReducer} from "react"
import {tasksAPI} from "@/shared/api/tasks/index.js";

const taskReducer = (state, action) => {
    switch (action.type) {
        case 'SET_ALL': {
            return Array.isArray(action.tasks) ? action.tasks : state
        }
        case 'ADD': {
            return [...state, action.task]
        }
        case 'TOGGLE_COMPLETE': {
            const {id, isDone} = action

            return state.map((task) => {return task.id === id ? {...task, isDone } : task})
        }
        case 'DELETE': {
            return state.filter(({id}) => id !== action.id)

        }
        case 'DELETE_ALL': {return []}
            default: return state
    }
}

export const useTask = () => {
    const [tasks, dispatch] = useReducer(taskReducer, [])
    const newTaskInputRef = useRef(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [disappearingTaskId, setDisappearingTaskId] = useState(null);
    const [appearingTaskId, setAppearingTaskId] = useState(null);
    const deleteAllTasks = useCallback(() => {
        const isConfirmed = confirm("Do you want to delete all tasks?");
        if (isConfirmed && tasks.length > 0) {
            tasksAPI.deleteAll(tasks)
                .then(() => dispatch({type: 'DELETE_ALL'}))
        }
    }, [tasks]);

    const deleteTask = useCallback((taskId) => {
        tasksAPI.delete(taskId).then(() => {
            setDisappearingTaskId(taskId);

            setTimeout(() => {
                dispatch({type: 'DELETE', id: taskId})
                setDisappearingTaskId(null);
            }, 350);
        })

    }, []);



    const toggleTask = useCallback((taskID, isDone) => {
        tasksAPI.toggleComplete(taskID, isDone)
            .then(() => {
              dispatch({type: 'TOGGLE_COMPLETE', id: taskID, isDone})})
    }, []);

    const addTask = useCallback((title, callback) => {
            const newTask = {
                title,
                isDone: false
            }
            tasksAPI.add(newTask)
                .then(addedTask => {
                    dispatch({type: 'ADD', task: addedTask})
                    callback()
                    setSearchQuery('');
                    newTaskInputRef.current?.focus()
                    setAppearingTaskId(addedTask.id);
                    setTimeout(() => {setAppearingTaskId(null);}, 350);
                })
    }, []);

    useEffect(() => {
        newTaskInputRef.current?.focus()
        tasksAPI.getAll ().then ((dataList) => {
            dispatch ({type: 'SET_ALL', tasks:dataList})
        })
    }, []);


    const filteredTasks = useMemo(() => {
        const clearSearchQuery = searchQuery.trim().toLowerCase()
        return clearSearchQuery.length > 0
            ? tasks.filter(task => task.title.toLowerCase().includes(clearSearchQuery))
            : null
    }, [searchQuery, tasks]);

    return {
        tasks,
        filteredTasks,
        deleteAllTasks,
        deleteTask,
        toggleTask,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask, disappearingTaskId, appearingTaskId,
    }
}