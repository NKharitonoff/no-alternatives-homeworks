import {useEffect, useState} from "react";
import {getTask, type TaskDetailsData} from "../dal/api";

export function useTaskDetails(boardId: string | null, selectedTaskId: string | null) {

    const [ taskDetails, setTaskDetails ] = useState<TaskDetailsData | null>(null)

    useEffect(() => {
        if (!selectedTaskId) {
            return;
        }
        getTask(boardId, selectedTaskId).then(json => setTaskDetails(json.data))
    }, [selectedTaskId])

    return {
        taskDetails
    }
}