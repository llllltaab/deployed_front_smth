import { useParams, useNavigate } from "react-router"
import { useEffect, useState } from "react";


import CreateTask from "../components/CreateTask";

export default function SingleTask() {
    const { id } = useParams();
    const navigate = useNavigate();


    const [task, setTask] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const singleTaskFunc = async () => {
            try {

                setLoading(true);
                setError("");

                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`);

                if (!response.ok) {
                    setError(`could not fetch that specific task. Status: ${response.status}`);
                    return;
                }

                const singTask = await response.json();

                setTask(singTask);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);
            }
        }

        singleTaskFunc()

    }, [id])


    if (loading) {
        return <p>Loading task...</p>;
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <>
            <CreateTask task={task} />

            <button
                onClick={() => {
                    navigate("/tasks")
                }}
            >Go Back</button>
        </>
    )

}