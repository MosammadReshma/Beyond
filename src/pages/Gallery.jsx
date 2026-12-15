import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { ImagePlus, X, Trash2, Images } from "lucide-react";
import "./Gallery.css";

const DB_NAME = "BeyondGallery";
const STORE_NAME = "photos";

function openGalleryDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getPhotos() {
  const db = await openGalleryDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();
  });
}

async function savePhoto(photo) {
  const db = await openGalleryDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(photo);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

async function removePhoto(id) {
  const db = await openGalleryDB();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

export default function GalleryPage() {
  const { username } = useOutletContext();
  const [photos, setPhotos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    let active = true;
    let createdUrls = [];

    async function loadPhotos() {
      try {
        const saved = await getPhotos();

        if (!active) return;

        const prepared = saved
          .sort((a, b) => b.createdAt - a.createdAt)
          .map((photo) => {
            const url = URL.createObjectURL(photo.blob);
            createdUrls.push(url);

            return { ...photo, url };
          });

        setPhotos(prepared);
      } catch {
        setError("The Gallery could not be loaded. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPhotos();

    return () => {
      active = false;
      createdUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [refresh]);

  async function handleUpload(event) {
    const files = Array.from(event.target.files || []);
    const imageFiles = files.filter((file) =>
      file.type.startsWith("image/")
    );

    if (!imageFiles.length) {
      setError("Please choose an image file.");
      return;
    }

    try {
      setError("");

      for (const file of imageFiles) {
        await savePhoto({
          id: crypto.randomUUID(),
          title: file.name.replace(/\.[^/.]+$/, ""),
          contributor: username || "Beyond member",
          createdAt: Date.now(),
          blob: file,
        });
      }

      setRefresh((value) => value + 1);
    } catch {
      setError("The image could not be saved. Try a smaller image.");
    }

    event.target.value = "";
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Remove this picture from this browser's Gallery?"
    );

    if (!confirmed) return;

    try {
      await removePhoto(id);
      setSelected(null);
      setRefresh((value) => value + 1);
    } catch {
      setError("The picture could not be removed.");
    }
  }

  return (
    <div className="page gallery-page">
      <section className="gallery-heading">
        <span className="eyebrow">A WALL OF LITTLE MOMENTS</span>
        <h1>The Gallery <span>✿</span></h1>
        <p>
          Photographs, creations, memories and little pieces
          of the world, collected in one place.
        </p>
      </section>

      <section className="gallery-intro">
        <div>
          <span className="eyebrow">THE BEYOND COLLECTION</span>
          <h2>Every picture has a story.</h2>
          <p>
            Share something you've made, captured or simply
            want to remember.
          </p>
        </div>

        <label className="gallery-upload-button">
          <ImagePlus size={18} />
          Add to the Gallery
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            hidden
          />
        </label>
      </section>

      {error && <p className="gallery-error">{error}</p>}

      {loading ? (
        <p className="gallery-empty">Opening the little museum...</p>
      ) : photos.length === 0 ? (
        <div className="gallery-empty">
          <Images size={42} />
          <h2>The walls are waiting.</h2>
          <p>
            Be the first to add a picture to this little collection.
          </p>
        </div>
      ) : (
        <div className="museum-grid">
          {photos.map((photo, index) => (
            <article
              className={`museum-tile tile-${index % 5}`}
              key={photo.id}
            >
              <button
                className="museum-image-button"
                onClick={() => setSelected(photo)}
                aria-label={`View ${photo.title}`}
              >
                <img src={photo.url} alt={photo.title} />
                <span className="museum-view-label">View picture ↗</span>
              </button>

              <div className="museum-caption">
                <h3>{photo.title}</h3>
                <p>Shared by {photo.contributor}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelected(null)}
          role="presentation"
        >
          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="gallery-close"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
            >
              <X size={22} />
            </button>

            <img src={selected.url} alt={selected.title} />

            <div className="lightbox-caption">
              <div>
                <h2>{selected.title}</h2>
                <p>Shared by {selected.contributor}</p>
              </div>

              <button
                className="gallery-delete"
                onClick={() => handleDelete(selected.id)}
                aria-label="Delete picture"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        </div>
      )}

      <p className="gallery-footnote">
        A little reminder: only share pictures you have permission to share. ♡
      </p>
    </div>
  );
}