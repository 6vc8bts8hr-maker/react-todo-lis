import {memo, useContext, useMemo} from 'react';
import { TasksContext } from '/src/entities/todo';
import Button from "/src/shared/ui/Button/";

const TodoInfo = ({styles}) => {
    const { tasks = [], deleteAllTasks } = useContext(TasksContext) ?? {};
    const total = tasks.length;
    const hasTasks = total > 0;
    const done = useMemo(
        () => tasks.filter(({ isDone }) => isDone).length,
        [tasks]
    );

    const remains = total - done;

    return (
        <div className={styles.info}>
            <div className={styles.totalTasks}>
                Done {done} from {total}
            </div>

            {remains > 0 ? (
                <div className={styles.to}>Unfinished: {remains}</div>
            ) : (
                <div className="todo__unknown">You've smashed all of them!</div>
            )}

            {hasTasks && (
                <Button
                    className={styles.deleteAllButton}
                    type="button"
                    onClick={deleteAllTasks}
                >
                    Delete all
                </Button>
            )}
        </div>
    );
};

export default memo(TodoInfo);
