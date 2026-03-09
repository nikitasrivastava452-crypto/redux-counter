import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "./slices/todosSlice";

function Todos() {
  const dispatch = useDispatch<any>();

  const { isLoading, data } = useSelector(
    (state: any) => state.todos
  );

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Todos List</h1>

      {isLoading && <p>Loading...</p>}

      <ul>
        {data.map((todo: any) => (
          <li key={todo.id}>
            {todo.title} — {todo.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todos;