import "./Profile.css";
import Navbar from "../../components/navbar/Navbar.jsx";
import grup2 from "../../assets/grup2.png";
import { useState } from "react";
import InputObraznic from "../../components/input/input.jsx";
export default function ProfilePage({ user, onLogout }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [tagsList, setTagsList] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setmessageType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCreatePost(e) {
    e.preventDefault();
    if (isSubmitting) return;

    setMessage("");
    setmessageType("");
    setIsSubmitting(true);

    try {
      const tagList = tagsList
        .split(",")
        .map(tag => tag.trim())
        .filter(tag => tag !== "");
      const tags = [...new Set(tagList)];

      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("description", description.trim());
      formData.append("tags", JSON.stringify(tags));
      if (videoFile) {
        formData.append("video", videoFile);
      }

      const response = await fetch("http://localhost:6969/vlogs/create", {
        method: "POST",
        credentials: "include",
        body: formData
      });
      const responseText = await response.text();
      if (!response.ok) {
        setMessage(responseText);
        setmessageType("error");
        return;
      }

      setMessage(responseText);
      setmessageType("success");
    } catch {
      setMessage("Nu am putut comunica cu serverul. Încearcă din nou.");
      setmessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="profile-page">
      <Navbar user={user} onLogout={onLogout} />
      <img className="decor decor-profile" src = {grup2} alt = "" />
      <main className="profile-content">
        <section className="profile-card">
          <h2>Profilul meu</h2>
          <p>Email: {user.email}</p>
          <p>Nume: {user.name}</p>
          <p>Telefon: {user.phone}</p>

          
        </section>

        <section className="profile-vlogs">
          <div className="profile-vlogs-title">
            <button 
            type="button" 
            className="profile-create-post"
            command="show-modal"
            commandfor="create-post-dialog"
            >
              Create Post
            </button>
            <h2>Vlogurile mele</h2>
          </div>
          

          {/* Aici vom adăuga lista postărilor */}

        </section>
      </main>
      <dialog
        id="create-post-dialog"
        className="create-post-modal"
        aria-labelledby="create-post-title"
      >
        <h2 id="create-post-title" className="create-post-heading">
          Creează o postare
        </h2>

        <form className="create-post-form" onSubmit={handleCreatePost}>
          <div className="video-upload-panel">
            <label className="video-upload-button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l10-10a4 4 0 0 1 5.66 5.66L9.41 17.42a2 2 0 0 1-2.83-2.83l9.19-9.19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Upload video</span>
              <input
                type="file"
                accept="video/mp4,video/webm"
                disabled={isSubmitting}
                onChange={e => setVideoFile(e.target.files?.[0] ?? null)}
              />
            </label>
            <p className="video-file-name" aria-live="polite">
              {videoFile?.name}
            </p>
          </div>

          <div className="create-post-fields">
            <InputObraznic value={name} type="text" text="Video name:" setThing={setName} />
            <InputObraznic value={description} type="text" text="Description:" setThing={setDescription} />
            <InputObraznic value={tagsList} type="text" text="Tags: travel, gaming" setThing={setTagsList} />

            {message && (
              <p className={"form-message " + messageType} role="status">
                {message}
              </p>
            )}

            <div className="button-wrapper">
              <button type="submit" className="profile-post-vlog" disabled={isSubmitting}>
                {isSubmitting ? "Se trimite…" : "Post Vlog"}
              </button>
            </div>
          </div>
        </form>

        <button
          className="create-post-close"
          type="button"
          command="close"
          commandfor="create-post-dialog"
          aria-label="Închide"
        >
          ×
        </button>
      </dialog>
    </div>
  );
}
