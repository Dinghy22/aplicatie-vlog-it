import "./LoadVlogs.css";
import { useId, useState } from "react";

export default function LoadVlogs({ vlogs = [], emptyMessage = "Nu există postări." }) {
  const [selectedVlog, setSelectedVlog] = useState(null);
  const dialogId = useId();
  const titleId = dialogId + "-title";

  function handleThumbnailLoaded(e) {
    const video = e.currentTarget;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.min(0.1, video.duration / 2);
    }
  }

  function handleClose(e) {
    const video = e.currentTarget.querySelector("video");
    if (video) {
      video.pause();
    }
    setSelectedVlog(null);
  }

  if (vlogs.length === 0) {
    return <p className="vlogs-empty">{emptyMessage}</p>;
  }

  return (
    <>
      <div className="vlogs-grid">
        {vlogs.map(vlog => (
          <button
            key={vlog._id}
            type="button"
            className="vlog-card"
            onClick={() => setSelectedVlog(vlog)}
            command="show-modal"
            commandfor={dialogId}
          >
            <span className="vlog-card-thumbnail">
              {vlog.videoUrl && (
                <video
                  className="vlog-card-preview"
                  src={`http://localhost:6969${vlog.videoUrl}`}
                  preload="metadata"
                  muted
                  playsInline
                  aria-hidden="true"
                  onLoadedMetadata={handleThumbnailLoaded}
                />
              )}
              <svg className="vlog-card-play" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M10 5 26 16 10 27Z" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <span className="vlog-card-name">{vlog.name}</span>
          </button>
        ))}
      </div>

      <dialog
        id={dialogId}
        className="vlog-details-modal"
        aria-labelledby={titleId}
        onClose={handleClose}
      >
        <button
          type="button"
          className="vlog-details-close"
          command="close"
          commandfor={dialogId}
          aria-label="Închide detaliile postării"
        >
          ×
        </button>

        {selectedVlog && (
          <div className={"vlog-details-content" + (selectedVlog.videoUrl ? " vlog-details-with-video" : "")}>
            {selectedVlog.videoUrl && (
              <video
                className="vlog-details-video"
                controls
                preload="metadata"
                src={`http://localhost:6969${selectedVlog.videoUrl}`}
              />
            )}

            <section className="vlog-details-text">
              <h2 id={titleId}>{selectedVlog.name}</h2>
              <p className="vlog-details-description">{selectedVlog.description}</p>

              {selectedVlog.tags?.length > 0 && (
                <ul className="vlog-details-tags" aria-label="Tagurile postării">
                  {selectedVlog.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              )}
            </section>
          </div>
        )}
      </dialog>
    </>
  );
}
