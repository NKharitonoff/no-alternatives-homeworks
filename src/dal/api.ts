type GetTaskOutput = {
    data: TaskDetailsData
}

export type TaskDetailsData = {
    id: string | null
    attributes: TaskDetailsDto
}

type TaskDetailsDto = {
    title: string
    boardTitle: string
    description: string | null
}

export const getTask = (boardId: string | null, taskId: string | null) => {
    const promise: Promise<GetTaskOutput> = fetch(`https://trelly.it-incubator.app/api/1.0/boards/${boardId}/tasks/${taskId}`, {
        headers: {
            "api-key": "438bcbdf-f5a8-4740-90d0-7bbf6c4aea14",
        },
    }).then((res) => res.json())
    return promise
}

export type GlobalTaskListItemJsonApiData = {
    id: string
    attributes: GlobalTaskListItemDto
}

type GlobalTaskListItemDto = {
    title: string
    boardId: string
    status: number
    priority: number
    addedAt: string
}

type GlobalTaskListResponse = {
    data: Array<GlobalTaskListItemJsonApiData>
}

export const getTasks = () => {
    const promise: Promise<GlobalTaskListResponse> = fetch("https://trelly.it-incubator.app/api/1.0/boards/tasks", {
        headers: {
            "api-key": "438bcbdf-f5a8-4740-90d0-7bbf6c4aea14",
        },
    })
        .then((res) => res.json())
    return promise
}