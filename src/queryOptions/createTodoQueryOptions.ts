import { queryOptions } from "@tanstack/react-query"

export const createTodoQueryOptions = () => {
    type Todo = {
        userId: number;
        id: number;
        title: string;
        completed: boolean;
    }
  const getTodos = async ():Promise<Todo[]> => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos"
    )
    if (!response.ok) {
      throw new Error("Network response was not ok")
    }
    return response.json()
  }

  return queryOptions({
    queryKey: ["todos"],
    queryFn: getTodos,
  })
}
