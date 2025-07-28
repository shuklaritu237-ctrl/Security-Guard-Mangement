import { redirect } from "react-router-dom";

export const AdminPage = () => {
    return (
        <>
            <button
                onClick={() => {
                    sessionStorage.clear();
                    window.location.href = "/";
                }}
            >
                Logout
            </button>
        </>
    )
}