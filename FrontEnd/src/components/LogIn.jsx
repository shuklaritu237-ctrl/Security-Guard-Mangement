import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export const LogIn = () => {
    const [logInType, setLogInType] = useState("");
    const nameRef = useRef();
    const passwordRef = useRef();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const name = nameRef.current.value;
        const password = passwordRef.current.value;

        try {
            const res = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ type: logInType, name, password }),
            });

            const data = await res.json();

            if (res.status === 200) {
                sessionStorage.setItem("userRole", logInType);
                sessionStorage.setItem("userName", name);

                navigate(logInType === "Admin" ? "/admin" : "/guard");
            } else {
                alert(data.msg);
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Unable to connect to server");
        }
    };

    const Admin_Guard = () => (
        <>
            <h3 onClick={() => setLogInType("Admin")}>Log in As Admin</h3>
            <h3 onClick={() => setLogInType("Guard")}>Log in As Guard</h3>
        </>
    );

    const Login = () => (
        <form onSubmit={handleSubmit}>
            <label>{logInType} Name:</label>
            <input type="text" ref={nameRef} placeholder="Enter name" required />

            <label>{logInType} Password:</label>
            <input type="password" ref={passwordRef} placeholder="Enter password" required />

            <input type="submit" value="Login" />
        </form>
    );

    return <>{!logInType ? <Admin_Guard /> : <Login />}</>;
};
