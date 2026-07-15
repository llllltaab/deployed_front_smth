import { useNavigate, useParams, useLocation } from "react-router";

export default function CreateTask({ task }) {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div>
            {
                Object.entries(task)
                    .map(([key, value]) => {
                        if (typeof value === "boolean") {
                            return <p key={key}>{key} --- {value ? "true" : "false"}</p>
                        } else {
                            return <p key={key}>{key} --- {value}</p>
                        }
                    })
            }


            {
                location.pathname !== "/tasks" ? <></> : (
                    <button
                        onClick={() => {
                            navigate(`/tasks/${task.id}`)
                        }}
                    >View More</button>
                )
            }
        </div>
    )
}