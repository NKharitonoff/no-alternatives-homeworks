import {useTaskDetails} from "../bll/useTaskDetails";
import styles from "./TaskDetails.module.css";

type Props ={
    boardId: string | null
    selectedTaskId: string | null
}

export function TaskDetails({boardId, selectedTaskId }: Props) {

    const { taskDetails } = useTaskDetails(boardId, selectedTaskId)

    return (
        <div className={styles.task}>
            <h2>Task detail</h2>
            {!taskDetails && !selectedTaskId && 'Task is not selected'}
            {!taskDetails && selectedTaskId && 'Loading...'}
            {taskDetails && selectedTaskId && taskDetails.id !== selectedTaskId && 'Loading...'}
            {taskDetails &&
                <div>
                    <ul>
                        <li>title - {taskDetails.attributes.title}</li>
                        <li>boardTitle - {taskDetails.attributes.boardTitle}</li>
                        <li>description - {taskDetails.attributes.description ?? 'no description'}</li>
                    </ul>
                </div>
            }
        </div>
    )
}