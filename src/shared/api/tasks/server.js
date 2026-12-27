export const URL = 'http://localhost:3001/tasks'
export const headers = {
    'Content-Type': 'application/json'
}
export const serverAPI = {
    getAll: () => {
        return fetch(`${URL}`, )
            .then(res => res.json())
    },

    getById: (id) => {
        return fetch(`${URL}/${id}`).then(res => {
            if (!res.ok) {throw new Error(res.statusText)}
            return res.json()})
    },

    add: (task) => {
        return fetch(`${URL}`, {
            method: "POST",
            headers,
            body: JSON.stringify(task)
        }).then(res => res.json())

    },
    delete: (id) => {
        return fetch(`${URL}/${id}`, {
            method: 'DELETE',
        })
    },
    deleteAll: (tasks) => {
        return Promise.all(
            tasks.map(({id}) => {
                return serverAPI.delete(id)
            })
        )
    },
    toggleComplete: (id, isDone) => {
        return fetch(`${URL}/${id}`, {method: "PATCH",
            headers,
            body: JSON.stringify({isDone})})
    }
}