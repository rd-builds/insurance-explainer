import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import { useRef, useEffect } from "react";

function App() {

  // 🎥 control video speed
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // 🔥 slower (0.5 = smooth calm)
    }
  }, []);

  return (
    <div>

      {/* 🎥 VIDEO BACKGROUND */}
      <video 
        ref={videoRef}
        autoPlay 
        loop 
        muted 
        playsInline
        className="video-bg"
      >
        <source src="/assets/koi.mp4" type="video/mp4" />
      </video>

      {/* 🔥 VIDEO MASK */}
      <div className="video-mask"></div>

      {/* MAIN CONTENT */}
      <div className="container">

        <Sidebar />

        <div className="main">
          <Navbar />
          <Dashboard />
        </div>

      </div>

    </div>
  );
}

export default App;