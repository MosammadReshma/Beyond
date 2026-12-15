
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  ImagePlus,
  X,
  Trash2,
  Images,
  Camera,
  Palette,
  Flower2,
  Sparkles,
  Upload,
  ArrowUpRight,
} from "lucide-react";
import "./Gallery.css";

const DB_NAME = "BeyondGallery";
const STORE_NAME = "photos";

const galleryCategories = [
  { name: "All", icon: Sparkles },
  { name: "Photography", icon: Camera },
  { name: "Art", icon: Palette },
  { name: "Nature", icon: Flower2 },
  { name: "Memories", icon: Images },
  { name: "Other", icon: ImagePlus },
];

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
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  const [showUpload, setShowUpload] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photography");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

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
        if (active) {
          setError("The Gallery could not be loaded. Please try again.");
        }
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

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter(
          (photo) => (photo.category || "Other") === activeCategory
        );

  const featuredPhoto = filteredPhotos[0];
  const remainingPhotos = filteredPhotos.slice(1);

  function openUpload() {
    setError("");
    setShowUpload(true);
  }

  function closeUpload() {
    if (saving) return;
    setShowUpload(false);
    setSelectedFile(null);
    setTitle("");
    setDescription("");
    setCategory("Photography");
  }

  async function handleUpload(event) {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please choose an image to add to the Gallery.");
      return;
    }

    if (!selectedFile.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await savePhoto({
        id: crypto.randomUUID(),
        title: title.trim() || "A little creation",
        description: description.trim(),
        category,
        contributor: username || "Beyond member",
        createdAt: Date.now(),
        blob: selectedFile,
      });

      setActiveCategory("All");
      setShowUpload(false);
      setSelectedFile(null);
      setTitle("");
      setDescription("");
      setCategory("Photography");
      setLoading(true);
      setRefresh((value) => value + 1);
    } catch {
      setError("The image could not be saved. Try a smaller image.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Remove this picture from this browser's Gallery?"
    );

    if (!confirmed) return;

    try {
      await removePhoto(id);
      setSelected(null);
      setLoading(true);
      setRefresh((value) => value + 1);
    } catch {
      setError("The picture could not be removed.");
    }
  }

  return (
    <div className="page gallery-page">
      <header className="gallery-heading">
        <span className="eyebrow">A LITTLE SPACE FOR BIG IMAGINATIONS</span>
        <h1>The Beyond Gallery <span>✳</span></h1>
        <p>
          A collection of things we've made, places we've seen,
          moments we've loved and stories we've captured.
        </p>
        <span className="gallery-heading-note">Collected with a little love ♡</span>
      </header>

      <section className="gallery-welcome">
        <div className="gallery-welcome-copy">
          <span className="eyebrow">THE COMMUNITY EXHIBITION</span>
          <h2>Every creation deserves a little corner.</h2>
          <p>
            A photograph, a painting, a tiny detail you noticed,
            or a moment you want to keep. There's room for it here.
          </p>
        </div>

        <button className="gallery-upload-button" onClick={openUpload}>
          <ImagePlus size={18} />
          Add your creation
        </button>

        <span className="gallery-welcome-flower flower-one">✿</span>
        <span className="gallery-welcome-flower flower-two">✳</span>
      </section>

      <div className="gallery-section-heading">
        <div>
          <span className="eyebrow">WANDER THROUGH</span>
          <h2>The collection</h2>
        </div>
        <span className="gallery-count">
          {photos.length} {photos.length === 1 ? "piece" : "pieces"}
        </span>
      </div>

      <nav className="gallery-categories" aria-label="Gallery categories">
        {galleryCategories.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`gallery-category ${
                activeCategory === item.name ? "active" : ""
              }`}
              onClick={() => setActiveCategory(item.name)}
            >
              <Icon size={16} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {error && <p className="gallery-error">{error}</p>}

      {loading ? (
        <div className="gallery-empty">
          <Images size={38} />
          <h2>Preparing the exhibition...</h2>
          <p>Just a little moment.</p>
        </div>
      ) : filteredPhotos.length === 0 ? (
        <div className="gallery-empty">
          <Images size={42} />
          <h2>
            {photos.length === 0
              ? "The walls are waiting."
              : "Nothing on this wall just yet."}
          </h2>
          <p>
            {photos.length === 0
              ? "Be the first to add something to this little collection."
              : "Try another category, or add a creation of your own."}
          </p>
          <button className="gallery-empty-button" onClick={openUpload}>
            <ImagePlus size={17} />
            Add something here
          </button>
        </div>
      ) : (
        <>
          {featuredPhoto && (
            <section className="gallery-featured">
              <button
                className="gallery-featured-image"
                onClick={() => setSelected(featuredPhoto)}
                aria-label={`View ${featuredPhoto.title}`}
              >
                <img src={featuredPhoto.url} alt={featuredPhoto.title} />
                <span className="gallery-featured-tag">FRESH FROM THE WALL</span>
                <span className="gallery-featured-open">
                  Take a closer look <ArrowUpRight size={16} />
                </span>
              </button>

              <div className="gallery-featured-caption">
                <div>
                  <span className="eyebrow">A FEATURED LITTLE MOMENT</span>
                  <h3>{featuredPhoto.title}</h3>
                  <p>
                    {featuredPhoto.description ||
                      "A little piece of someone's world."}
                  </p>
                  <span className="gallery-contributor">
                    Shared by {featuredPhoto.contributor}
                  </span>
                </div>
                <span className="gallery-featured-flower">✿</span>
              </div>
            </section>
          )}

          {remainingPhotos.length > 0 && (
            <section className="museum-grid">
              {remainingPhotos.map((photo, index) => (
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
                    <span className="museum-view-label">
                      View creation ↗
                    </span>
                  </button>

                  <div className="museum-caption">
                    <span className="museum-category">
                      {photo.category || "Other"}
                    </span>
                    <h3>{photo.title}</h3>
                    {photo.description && <p>{photo.description}</p>}
                    <span className="museum-contributor">
                      by {photo.contributor}
                    </span>
                  </div>
                </article>
              ))}
            </section>
          )}
        </>
      )}

      <div className="gallery-bottom-note">
        <span>✿</span>
        <p>
          There's no right way to create. We're happy you're sharing
          a little piece of your world.
        </p>
        <span>✿</span>
      </div>

      <p className="gallery-footnote">
        Please only share pictures and creations you have permission to share.
        Your uploads are currently saved in this browser, not shared with other
        members. ♡
      </p>

      {showUpload && (
        <div className="gallery-modal-backdrop" onClick={closeUpload}>
          <form
            className="gallery-upload-modal"
            onSubmit={handleUpload}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-modal-close"
              onClick={closeUpload}
              aria-label="Close upload form"
            >
              <X size={21} />
            </button>

            <span className="eyebrow">ADD TO THE COLLECTION</span>
            <h2>Share a little creation.</h2>
            <p className="gallery-modal-description">
              Give your picture a title and tell us a little about it.
            </p>

            <label className="gallery-file-picker">
              <Upload size={22} />
              <strong>
                {selectedFile ? selectedFile.name : "Choose an image"}
              </strong>
              <span>JPG, PNG, WEBP and other image formats</span>
              <input
                type="file"
                accept="image/*"
                onChange={(event) =>
                  setSelectedFile(event.target.files?.[0] || null)
                }
              />
            </label>

            <label className="gallery-form-label">
              Title
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Give your creation a name..."
                maxLength={80}
              />
            </label>

            <label className="gallery-form-label">
              Category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {galleryCategories
                  .filter((item) => item.name !== "All")
                  .map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
              </select>
            </label>

            <label className="gallery-form-label">
              A little description <span>(optional)</span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What's the story behind it?"
                rows={3}
                maxLength={300}
              />
            </label>

            <button
              className="gallery-submit-button"
              type="submit"
              disabled={saving}
            >
              {saving ? "Adding to the Gallery..." : "Add to the Gallery ♡"}
            </button>
          </form>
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
                <span className="eyebrow">
                  {selected.category || "A LITTLE CREATION"}
                </span>
                <h2>{selected.title}</h2>
                {selected.description && <p>{selected.description}</p>}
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
    </div>
  );
}
