import { useState } from "react"
import { useNavigate } from "react-router";

export default function NewTask() {
    const navigate = useNavigate()

    const [inputVals, setInputVals] = useState({ title: "", completed: false });
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false);

    return (
        <>
            <form
                onSubmit={async (e) => {
                    e.preventDefault();
                    setError("");

                    if (inputVals.title.trim() === "") {
                        setError("Title is required.");
                        return;
                    }

                    try {
                        setSubmitting(true);

                        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(inputVals)
                        })

                        if (!response.ok) {
                            const errorData = await response.json().catch(() => {
                                return null;
                            });

                            setError(
                                errorData?.message ||
                                `Could not create task. Status: ${response.status}`
                            );

                            return;
                        }

                        const createdTask = await response.json();

                        setInputVals({
                            title: "",
                            completed: false
                        })

                        navigate(`/tasks/${createdTask.id}`);

                    } catch (err) {

                        setError(err.message);

                    } finally {

                        setSubmitting(false);
                    }
                }}
            >
                <label htmlFor="titleInp">Title</label>

                <input
                    type="text"
                    id="titleInp"
                    value={inputVals.title}
                    onChange={(e) => {
                        setInputVals((prevInputVals) => {
                            return {
                                ...prevInputVals,
                                title: e.target.value
                            }
                        })
                    }}
                />


                <label htmlFor="completedInp">
                    <input
                        type="checkbox"
                        id="completedInp"
                        checked={inputVals.completed}
                        onChange={(e) => {
                            setInputVals((prevInputVals) => ({
                                ...prevInputVals,
                                completed: e.target.checked
                            }));
                        }}
                    />

                    Completed
                </label>

                {
                    error ? <p>{error}</p> : ""
                }

                <button type="submit" disabled={submitting}>
                    {submitting ? "Creating..." : "Submit New Task"}
                </button>

            </form>

            <button onClick={() => {
                navigate("/tasks");
            }}>Go Back</button>
        </>
    )
}