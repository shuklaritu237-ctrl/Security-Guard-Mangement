import { useRef, useState } from "react";
import { Camera } from "../Features/Camera";

export const GuardPage = () => {
  const nameRef = useRef();
  const phoneRef = useRef();
  const flatRef = useRef();
  const cameraRef = useRef();
  const [cameraOn, setCameraOn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = nameRef.current.value;
    const phone_number = phoneRef.current.value;
    const flat_number = flatRef.current.value;
    const now = new Date();
    const time = now.toLocaleTimeString();
    const date = now.toLocaleDateString();

    const image = cameraRef.current.getImage();
    if (!image) {
      alert("Please capture an image before submitting.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/visitors/Add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone_number, flat_number, time, date, image }),
      });

      if (res.status === 200) {
        alert("Visitor data submitted.");
        cameraRef.current.resetCamera(); // <-- this will restart camera after submission
      } else {
        alert("Server error.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit.");
    }
  };

  return (
    <div>
      <h2 style={!cameraOn ? {} : { display: "none" }}>Visitor Details</h2>
      <button 
        onClick={() => setCameraOn(true)} 
        style={!cameraOn ? {} : { display: "none" }}
      >Click Image of the Visitor</button>

       {cameraOn && <Camera ref={cameraRef}/> }

      <form onSubmit={handleSubmit} style={!cameraOn ? {} : { display: "none" }}>
        <label>Name:</label>
        <input type="text" ref={nameRef} required />

        <label>Phone:</label>
        <input type="tel" pattern="[0-9]*" inputMode="numeric" ref={phoneRef} required />

        <label>Flat:</label>
        <input type="text" ref={flatRef} required />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};
