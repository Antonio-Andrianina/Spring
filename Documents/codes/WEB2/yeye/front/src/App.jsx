import { useEffect, useState } from "react"


export default function App() {
  const [todo, setTodo] = useState([null])

  const fetchPosts = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
      setPosts(response.data)

    } catch (error) {
      console.error("Error fetching todo", error);
    }
  };
  
  /*
  useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
      .catch((error) => console.error("Error fetching todo", error));
      */
  

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="App">
      <h1>Todo List</h1>
      {todo ? (
        <div>
          <h2>{todo.title}</h2>
          <p>Status: {todo.completed ? "Completed" : "Not Completed"}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )

}


