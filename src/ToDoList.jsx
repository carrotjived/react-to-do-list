import { ToDoItems } from "./ToDoItems";
export function ToDolist({ todos, toggleTodo, deleteTodo }) {
  return (
    <ul className="list">
      {todos.map((todo) => {
        return (
          <ToDoItems {...todo} key={todo.id} toggleTodo={toggleTodo} deleteTodo={deleteTodo}
            
          />
        );
      })}
    </ul>
  );
}
