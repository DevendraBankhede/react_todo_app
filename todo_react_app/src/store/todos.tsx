import { createContext, useContext, useState, type ReactNode } from "react";

export type TodosProviderProps = {
    children : ReactNode
}

export type Todo = {
    id:string;
    task:string;
    completed:boolean;
    createdAt:Date;
}
export type todoContext = {
    todos:Todo[];
    handleAddToDo:(task:string) => void;
    toggleTodoAsCompleted:(id:string) => void;
    handleDeleteTodo:(id:string) => void;
}

const todoContext = createContext<todoContext | null >(null);

export const  TodosProvider = ({children}:TodosProviderProps) =>{
    const [todos, setToDos] = useState<Todo[]>(() => {
        try {
            const newTodos = localStorage.getItem("todos") || "[]";
            return JSON.parse(newTodos) as Todo[]
        } catch {
            return []
        }
    });
    const handleAddToDo = (task:string) => {
        setToDos((prev) => {
            const newTodos:Todo[]= [
                {
                    id:Math.random().toString(),
                    task:task,
                    completed:false,
                    createdAt:new Date()
                },
                ...prev
            ]
            localStorage.setItem("todos",JSON.stringify(newTodos))
            return newTodos
        })
    }

    // mark compelted
    const toggleTodoAsCompleted = (id:string) => {
        setToDos((prev) => {
            const newTodos = prev.map((todo) => {
                if(todo.id === id){
                    return { ...todo, completed:!todo.completed }
                }
                return todo;
            })
            localStorage.setItem("todos",JSON.stringify(newTodos))
            return newTodos
        })
    }

    const handleDeleteTodo = (id:string) =>{
        setToDos((prev) => {
            const newTodos = prev.filter((filterTodo) => filterTodo.id != id);
            localStorage.setItem("todos",JSON.stringify(newTodos))
            return newTodos;
        })
    }


    return <todoContext.Provider value={{todos, handleAddToDo, toggleTodoAsCompleted, handleDeleteTodo}}>
        {children}
    </todoContext.Provider>
}

// consumer

// eslint-disable-next-line react-refresh/only-export-components
export const useTodos = () => {
    const todosConsumer = useContext(todoContext);
    if(!todosConsumer){
        throw new Error("useTodos used outside of Provider");
    }
    return todosConsumer;
}