import React, {
  useRef,
  useState,
  useEffect,
  useImperativeHandle,
  forwardRef,
} from "react";

export const Camera = forwardRef((_, ref) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [facingMode, setFacingMode] = useState("user");
  const [imageData, setImageData] = useState(null);
  const [firstLoad, setFirstLoad] = useState(true);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const startCamera = async (mode) => {
    stopCamera(); // Ensure instant shutdown before start

    try {
      const constraints = {
        video: { facingMode: { exact: mode } },
        audio: false,
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      // if (!firstLoad) {
      //   alert(`Switched to ${mode === "user" ? "front" : "back"} camera`);
      // }
    } catch (err) {
      if (!firstLoad) {
        alert(`No ${mode === "user" ? "front" : "back"} camera found. Trying opposite.`);
      }

      const fallbackMode = mode === "user" ? "environment" : "user";
      if (fallbackMode !== mode) {
        setFacingMode(fallbackMode); // trigger camera switch
      }
    }
  };

  const captureImage = async () => {
    if (!videoRef.current) return;
    const video = videoRef.current;

    const track = streamRef.current?.getVideoTracks?.()[0];
    if (!track) return;

    const imageCapture = new ImageCapture(track);
    try {
      const blob = await imageCapture.takePhoto();
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageData(reader.result);
        stopCamera();
      };
      reader.readAsDataURL(blob);
    } catch (err) {
      console.error("Capture error:", err);
    }
  };

  const retakeImage = () => {
    setImageData(null);
    startCamera(facingMode);
  };

  const finalizeImage = () => {
    if (imageData) {
      alert("Image selected.");
    }
  };

  const toggleCamera = () => {
    const newMode = facingMode === "user" ? "environment" : "user";
    setFacingMode(newMode); // triggers useEffect below
  };

  // Handle visibility
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        if (!imageData) startCamera(facingMode);
      } else {
        stopCamera();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    startCamera(facingMode);
    setFirstLoad(false);

    return () => {
      stopCamera();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Facing mode change handler
  useEffect(() => {
    if (!firstLoad) {
      startCamera(facingMode);
    }
  }, [facingMode]);

  useImperativeHandle(ref, () => ({
    getImage: () => imageData,
    resetCamera: () => {
      setImageData(null);
      startCamera(facingMode);
    },
  }));

  return (
    <div>
      {imageData ? (
        <div>
          <img src={imageData} alt="Captured" width="100%" />
          <button onClick={retakeImage}>Retake</button>
          <button onClick={finalizeImage}>OK</button>
        </div>
      ) : (
        <div>
          <video ref={videoRef} autoPlay playsInline width="100%" />
          <button onClick={captureImage}>Capture</button>
          <button onClick={toggleCamera}>Switch Camera</button>
        </div>
      )}
    </div>
  );
});
