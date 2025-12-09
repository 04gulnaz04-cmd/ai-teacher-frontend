import React, { useState } from "react"; 
import axios from "axios";

function App() {
  const [audioText, setAudioText] = useState("");
  const [videoText, setVideoText] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);

  // 🔥 BACKEND IP — МІНЕ ОСЫ ЖЕРДЕ ӨЗГЕРТІЛДІ
  const BACKEND_URL = "http://172.20.10.13:5000";

  const generateAudio = async () => {
    try {
      setLoadingAudio(true);
      const res = await axios.post(`${BACKEND_URL}/api/generate-audio`, {
        text: audioText,
      });
      setAudioUrl(res.data.url);
    } catch (error) {
      console.error(error);
      alert("Аудио жасау кезінде қате болды");
    } finally {
      setLoadingAudio(false);
    }
  };

  const generateVideo = async () => {
    try {
      setLoadingVideo(true);
      const res = await axios.post(`${BACKEND_URL}/api/generate-video`, {
        text: videoText,
      });
      setVideoUrl(res.data.url);
    } catch (error) {
      console.error(error);
      alert("Видео жасау кезінде қате болды");
    } finally {
      setLoadingVideo(false);
    }
  };

  return (
    <div style={{
      width: "800px",
      margin: "0 auto",
      fontFamily: "Arial",
      paddingTop: "40px"
    }}>
      <h1 style={{ textAlign: "center" }}>AI Teacher Assistant</h1>

      {/* АУДИО */}
      <div style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        marginBottom: "40px"
      }}>
        <h2>🎧 Аудио генерация</h2>
        <textarea
          value={audioText}
          onChange={(e) => setAudioText(e.target.value)}
          placeholder="Аудиоға арналған мәтін жазыңыз..."
          style={{
            width: "100%",
            height: "100px",
            padding: "10px",
            fontSize: "16px"
          }}
        />
        <button
          onClick={generateAudio}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            fontSize: "16px"
          }}
        >
          {loadingAudio ? "Генерация..." : "Аудио жасау"}
        </button>

        {audioUrl && (
          <div style={{ marginTop: "20px" }}>
            <audio controls src={audioUrl}></audio>
          </div>
        )}
      </div>

      {/* ВИДЕО */}
      <div style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px"
      }}>
        <h2>🎥 Видео генерация</h2>
        <textarea
          value={videoText}
          onChange={(e) => setVideoText(e.target.value)}
          placeholder="Видео мәтінін жазыңыз..."
          style={{
            width: "100%",
            height: "100px",
            padding: "10px",
            fontSize: "16px"
          }}
        />
        <button
          onClick={generateVideo}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            fontSize: "16px"
          }}
        >
          {loadingVideo ? "Генерация..." : "Видео жасау"}
        </button>

        {videoUrl && (
          <div style={{ marginTop: "20px" }}>
            <video width="100%" controls src={videoUrl}></video>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;


