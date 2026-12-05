import "./LoadVlogs.css";
import { useId, useState } from "react";
import likedImage from "../../assets/testoasa_mbappe.png";

export default function LoadVlogs({
  vlogs = [],
  emptyMessage = "Nu există postări.",
  canLike = false,
  showTags = false,
  onLike
}) {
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
          <article key={vlog._id} className="vlog-card">
            <button
              type="button"
              className="vlog-open"
              onClick={() => setSelectedVlog(vlog)}
              command="show-modal"
              commandfor={dialogId}
              aria-label={`Deschide postarea: ${vlog.name}`}
            >
              <span className="vlog-card-thumbnail">
                {vlog.videoUrl && (
                  <video
                    className="vlog-card-preview"
                    src={vlog.videoUrl}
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
            </button>

            <div className="vlog-card-heading">
              <button
                type="button"
                className="vlog-title-open"
                onClick={() => setSelectedVlog(vlog)}
                command="show-modal"
                commandfor={dialogId}
              >
                <span className="vlog-card-name">{vlog.name}</span>
              </button>

              <button
                type="button"
                className={"vlog-like" + (vlog.isLiked ? " is-liked" : "")}
                disabled={!canLike || typeof onLike !== "function"}
                aria-pressed={Boolean(vlog.isLiked)}
                aria-label={`${vlog.isLiked ? "Retrage like-ul" : "Dă like"}: ${vlog.name}`}
                title={!canLike ? "Like-urile sunt disponibile pe Search pentru utilizatorii autentificați." : undefined}
                onClick={() => onLike?.(vlog)}
              >
                <img src={likedImage} alt="" />
                <span>{vlog.likesCount ?? 0}</span>
              </button>
            </div>

            {showTags && vlog.tags?.length > 0 && (
              <div className="vlog-tags-row">
                <span>Tags:</span>
                <ul className="vlog-tags" aria-label="Tagurile postării">
                  {vlog.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            )}
          </article>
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
          <div className="vlog-details-content">
            {selectedVlog.videoUrl && (
              <video
                className="vlog-details-video"
                controls
                preload="metadata"
                src={selectedVlog.videoUrl}
              />
            )}

            <section className="vlog-details-text">
              <div className="vlog-details-heading">
                <h2 id={titleId}>{selectedVlog.name}</h2>
                <div className="vlog-details-likes" aria-label={`${selectedVlog.likesCount ?? 0} like-uri`}>
                  <img src={likedImage} alt="" />
                  <span>{selectedVlog.likesCount ?? 0}</span>
                </div>
              </div>

              {selectedVlog.tags?.length > 0 && (
                <div className="vlog-tags-row">
                  <span>Tags:</span>
                  <ul className="vlog-tags" aria-label="Tagurile postării">
                    {selectedVlog.tags.map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              )}
              <p className="vlog-details-description">{selectedVlog.description}</p>
            </section>
          </div>
        )}
      </dialog>
    </>
  );
}
