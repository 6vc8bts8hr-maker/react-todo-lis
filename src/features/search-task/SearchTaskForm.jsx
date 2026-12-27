import Field from "/src/shared/ui/Field";
import {useContext} from "react";
import {TasksContext} from "/src/entities/todo"

const SearchTaskForm = ({styles}) => {
    const {searchQuery, setSearchQuery} = useContext(TasksContext);
    return (
        <form className={styles.form}
              onSubmit={(e) => e.preventDefault()}>
            <Field
                className={styles.field}
                label="Search Task"
                id="search-task"
                type="search"
                value={searchQuery}
                onInput={(event) => setSearchQuery(event.target.value)}/>
    </form>
    )
}

export default SearchTaskForm;