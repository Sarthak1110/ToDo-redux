import { useSelector, useDispatch } from "react-redux"
import AddForm from "./AddForm";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";


export default function Todo(){
   const todos = useSelector((state) => state.todos.todos);
   const dispatch = useDispatch();
   
   console.log('Current todos:', todos);
   
   const handleDelete = (id) => {
    dispatch(deleteTodo(id));
   }
   
   const handleMarkAsDone = (id) => {
    dispatch(markAsDone(id));
   }
   
   return(
        <>
            <AddForm />
            <div className="todo-list">
                <h2>📋 Your Tasks</h2>
                {todos.length === 0 ? (
                    <div className="empty-state">
                        <h3>🎉 No tasks yet!</h3>
                        <p>Add your first task above to get started</p>
                    </div>
                ) : (
                    <ul>
                        {todos.map((todo) => (
                            <li key={todo.id} className="todo-item">
                                <div className="todo-content">
                                    <span className={`todo-text ${todo.isDone ? 'completed' : ''}`}>
                                        {todo.task}
                                    </span>
                                    <span className={`todo-status ${todo.isDone ? 'done' : 'pending'}`}>
                                        {todo.isDone ? 'Done' : 'Pending'}
                                    </span>
                                </div>
                                <div className="todo-actions">
                                    <button 
                                        className="btn btn-done" 
                                        onClick={() => handleMarkAsDone(todo.id)}
                                        disabled={todo.isDone}
                                    >
                                        {todo.isDone ? 'Completed' : 'Mark Done'}
                                    </button>
                                    <button 
                                        className="btn btn-delete" 
                                        onClick={() => handleDelete(todo.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    )
}