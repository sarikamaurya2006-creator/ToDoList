import { use, useState } from "react";
function ToDoCard() {
    const [Todos, setTodos] = useState([])
    const [Task, setTask] = useState("")

    function handleSubmit() {
        setTodos([...Todos, Task]);
        console.log(Todos)
        setTask("")
    }

    return (
        <div className="container col-lg-5">
            <div className="card card-body">
                <h1 className="text-center">Student Records Form</h1>
                <div className="p-2 border-dark border">
                    <h3 >List of students</h3>
                    <ul>{
                            Todos.map((todo, index) => (
                                <li key={index}>{todo}</li>
                            ))
                        }

                    </ul>
                </div>
                <br />
                <input onChange={(e) => {
                    setTask(e.target.value)
                }} type="text" value={Task} className="form-control mb-4" />
                <button onClick={handleSubmit} className="btn btn-success">Add new student </button>

            </div>

        </div>
    )
}
export default ToDoCard;
