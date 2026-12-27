import Field from "/src/shared/ui/Field"
import Button from "/src/shared/ui/Button";
import {useContext, useState} from "react";
import {TasksContext} from "/src/entities/todo";

const AddTaskForm = ({styles}) => {
    const {
        addTask,
        newTaskInputRef
    } = useContext(TasksContext)

    const onSubmit = (e) => {
        e.preventDefault()
        if (!idNewTaskTitleClear) {addTask(clearNewTaskTitle, () => {setNewTaskTitle('')})}

    }

    const [newTaskTitle, setNewTaskTitle] = useState("");

    const [errors, setErrors] = useState('');
    const clearNewTaskTitle = newTaskTitle.trim()
    const idNewTaskTitleClear = clearNewTaskTitle.length === 0

    const onInput = (event) => {
        const {value} = event.target
        const only_spaces = value.trim()
        const has_only_spaces = only_spaces.length === 0 && value.length > 0
        setNewTaskTitle(value)
        setErrors(has_only_spaces ? 'no empty tasks': '')
    }

    return (
        <form className={styles.form} onSubmit={onSubmit}>
            <Field
                className={styles.field}
                label="New TT"
                id="new-task"
                value={newTaskTitle}
                error={errors}
                onInput={onInput}
                inputRef={newTaskInputRef}

            />
            <Button type="submit"
                    isDisabled={
                idNewTaskTitleClear}>Add</Button>
        </form>
    );
};

export default AddTaskForm;
