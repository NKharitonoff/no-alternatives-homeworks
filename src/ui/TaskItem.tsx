import {useState} from "react";
import {type GlobalTaskListItemJsonApiData} from "../dal/api";
import styles from "./TaskItem.module.css";
import clsx from "clsx";

type Props = {
    task: GlobalTaskListItemJsonApiData
    onTaskSelected: (boardId: string | null, taskId: string | null) => void
    isSelected: boolean | null
}

export function TaskItem({task, onTaskSelected, isSelected}: Props) {

    const [checked, setChecked] = useState<boolean>(task.attributes.status === 2);
    const handleChange = () => setChecked(!checked)

    const handleSelect = () => onTaskSelected?.(task.attributes.boardId, task.id)


    const taskClassName = clsx({
        [styles.task]: true,
        [styles.default]: task.attributes.priority < 2,
        [styles.highPriority]: task.attributes.priority >= 2,
        [styles.selected]: isSelected
    });

    const titleClassName = clsx({[styles.statusDone]: task.attributes.status===2});

    return (
        <div key={task.id} className={taskClassName} onClick={handleSelect}>
            <p>
                <b>Title</b>: <span className={titleClassName}>{task.attributes.title}</span>
            </p>
            <p>
                <b>Status</b>: <input type="checkbox" checked={task.attributes.status===2} onChange={handleChange}/>
            </p>
            <p>
                <b>Task creation date</b>: {new Date(task.attributes.addedAt).toLocaleDateString()}
            </p>
        </div>
    )
}