import {TaskItem} from "./TaskItem";
import {useTasks} from "../bll/useTasks";
import styles from "./TaskList.module.css";

type Props = {
    selectedTaskId: string | null
    onTaskSelected: (boardId: string | null, taskId: string | null) => void
}

export function TaskList({selectedTaskId, onTaskSelected}:Props) {

    const { tasks } = useTasks()


    const handleResetClick = () => {
        onTaskSelected?.(null, null)
    }

    const handleSelect = (boardId: string | null, taskId: string | null) => {
        onTaskSelected?.(boardId, taskId)
    }

    if (tasks === null) {
        return (
            <>
                <h4>Loading...</h4>
            </>
        )
    }

    if (tasks.length === 0) {
        return (
            <>
                <h4>No tasks</h4>
            </>
        )
    }

    return (
        <div>
            <div className={styles.tasks}>
                <div>
                    {tasks.map((task) => {
                        return (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onTaskSelected={handleSelect}
                                isSelected={task.id === selectedTaskId}
                            />
                        )
                    })}
                </div>
            </div>
            <hr/>
            <button onClick={handleResetClick}>Reset selection</button>
        </div>
    )

}