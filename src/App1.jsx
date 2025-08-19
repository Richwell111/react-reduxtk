// import { Suspense } from "react"
// import Card from "./components/Card"
// import SkeletonCard from "./components/SkeletonCard"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { addTodo, fetchTodos } from "./api"
import TodoCard from "./components/TodoCard"
import { useState } from "react"
import toast from "react-hot-toast"
 
const App = () => {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState("")
  const [search, setSearch] = useState("")
  const {data:todos,isLoading} = useQuery({
    queryKey: ["todos",{search}],
    queryFn:()=>fetchTodos(search)
  })
   const { mutateAsync: addToMutation } = useMutation({
    mutationFn: addTodo,
     onSuccess: () => {
      toast.success("✅ Todo added successfully!")
      queryClient.invalidateQueries({ queryKey: ["todos"] }) // refetch todos
    },
    onError: (error) => {
      toast.error(`❌ Failed to add todo: ${error.message}`)
    },
  })
  if (isLoading){
    <div>Loading</div>
  }
  return (
    <>
    <div>
      <input type="text"  value={title} onChange={(e)=>setTitle(e.target.value)}/>
    <button onClick={async()=>{
      try {
        await addToMutation({title})
        setTitle("")
      } catch (error) {
        console.error("Error adding todo:", error)
        
      }
    }}>Add </button>
    </div>
     <div>
      {todos?.map((todo) => (
         <TodoCard key={todo.id} todo={todo}/>
      )  )}
     </div>
    </>
  )
}

export default App
