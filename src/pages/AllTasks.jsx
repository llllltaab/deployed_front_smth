import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import CreateTask from "../components/CreateTask";

function AllTasks() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const tasksAsyncFun = async () => {
            try {

                setLoading(true);
                setError("");

                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`);

                if (!response.ok) {
                    setError(`Could not fetch tasks. Status: ${response.status}`);
                    return;
                }

                const data = await response.json();

                setTasks(data);

            } catch (err) {

                setError(err.message);

            } finally {
                setLoading(false);
            }
        }

        tasksAsyncFun();

    }, [])



    if (loading) {
        return <p>Loading tasks...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (tasks.length === 0) {
        return <p>No tasks found.</p>;
    }

    return (
        <>
            <ul>
                {tasks.map((task) => {
                    return (
                        <li key={task.id}>
                            <CreateTask task={task} />
                        </li>
                    );
                })}
            </ul>

            <button
                onClick={() => {
                    navigate("new");
                }}
            >Crete new Task</button>
        </>
    );
}


export default AllTasks;