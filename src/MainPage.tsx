import {TaskList} from "./ui/TaskList";
import {TaskDetails} from "./ui/TaskDetails";
import {useTaskSelection} from "./bll/useTaskSelection";
import styles from "./MainPage.module.css";

export function MainPage() {

    const  { boardId, setBoardId, selectedTaskId, setSelectedTaskId } = useTaskSelection()

    const handleTaskSelect = (boardId: string | null, taskId: string | null): void => {
        setBoardId(boardId)
        setSelectedTaskId(taskId)
    }

    return (
        <div>
            <div className={styles.container}>
                <TaskList selectedTaskId={selectedTaskId} onTaskSelected={handleTaskSelect}/>
                <TaskDetails boardId={boardId} selectedTaskId={selectedTaskId}/>
            </div>
        </div>
    )
}