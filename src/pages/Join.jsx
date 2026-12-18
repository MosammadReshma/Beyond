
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
import { supabase } from "../lib/supabase";
import "./Gallery.css";

const BUCKET = "beyond-gallery";

const galleryCategories = [
  { name: "All", icon: Sparkles },
  { name: "Photography", icon: Camera },
  { name: "Art", icon: Palette },
  { name: "Nature", icon: Flower2 },
  { name: "Memories", icon: Images },
  { name: "Other", icon: ImagePlus },
];

export default function GalleryPage() {
  const { username } = useOutletContext();

  const [photos, setPhotos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showUpload, setShowUpload] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photography");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const [currentUserId, setCurrentUserId] = useState(null);

  // Get the currently authenticated Supabase user
  useEffect(() => {
    async function getCurrentUser() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        setError("Please join Beyond again to access the Gallery.");
        setLoading(false);
        return;
      }

      setCurrentUserId(data.user.id);
    }

    getCurrentUser();
  }, []);

  // Load all community Gallery posts
  useEffect(() => {
    if (!currentUserId) return;

    let active = true;

    async function loadPhotos() {
      try {
        setLoading(true);
        setError("");

        const { data, error } = await supabase
          .from("gallery_posts")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;

        const prepared = await Promise.all(
          (data || []).map(async (photo) => {
            if (!photo.image_auth) {
              return {
                ...photo,
                url: "",
                contributor: photo.author || "Beyond member",
              };
            }

            const { data: imageData, error: imageError } =
              await supabase.storage
                .from(BUCKET)
                .createSignedUrl(photo.image_auth, 3600);

            if (imageError) {
              console.error("Image loading error:", imageError);
            }

            return {
              ...photo,
              url: imageData?.signedUrl || "",
              contributor: photo.author || "Beyond member",
              createdAt: new Date(photo.created_at).getTime(),
            };
          })
        );

        if (active) {
          setPhotos(prepared.filter((photo) => photo.url));
        }
      } catch (err) {
        console.error("Gallery loading error:", err);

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
    };
  }, [currentUserId]);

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

    if (!currentUserId) {
      setError("Please sign in again before uploading.");
      return;
    }

    let imagePath = null;

    try {
      setSaving(true);
      setError("");

      const fileExtension =
        selectedFile.name.split(".").pop()?.toLowerCase() || "jpg";

      imagePath = `${currentUserId}/${crypto.randomUUID()}.${fileExtension}`;

      // Upload image to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(imagePath, selectedFile, {
          contentType: selectedFile.type,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // Save the image details in the Gallery database
      const { error: insertError } = await supabase
        .from("gallery_posts")
        .insert({
          user_id: currentUserId,
          author: username || "Beyond member",
          caption: description.trim(),
          image_auth: imagePath,
          title: title.trim() || "A little creation",
          category,
          description: description.trim(),
        });

      if (insertError) {
        // Remove uploaded image if database insertion fails
        await supabase.storage.from(BUCKET).remove([imagePath]);
        throw insertError;
      }

      setActiveCategory("All");
      setShowUpload(false);
      setSelectedFile(null);
      setTitle("");
      setDescription("");
      setCategory("Photography");

      await refreshGallery();
    } catch (err) {
      console.error("Gallery upload error:", err);
      setError(
        err.message || "The image could not be uploaded. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  async function refreshGallery() {
    setLoading(true);

    const { data, error } = await supabase
      .from("gallery_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      setError("The Gallery could not be refreshed.");
      setLoading(false);
      return;
    }

    const prepared = await Promise.all(
      (data || []).map(async (photo) => {
        const { data: imageData, error: imageError } =
          await supabase.storage
            .from(BUCKET)
            .createSignedUrl(photo.image_auth, 3600);

        if (imageError) console.error(imageError);

        return {
          ...photo,
          url: imageData?.signedUrl || "",
          contributor: photo.author || "Beyond member",
        };
      })
    );

    setPhotos(prepared.filter((photo) => photo.url));
    setLoading(false);
  }

  async function handleDelete(photo) {
    if (photo.user_id !== currentUserId) {
      setError("You can only remove your own creations.");
      return;
    }

    const confirmed = window.confirm(
      "Remove this picture from the Beyond Gallery?"
    );

    if (!confirmed) return;

    try {
      setError("");

      // Delete the database record belonging to the current user
      const { data, error: deleteError } = await supabase
        .from("gallery_posts")
        .delete()
        .eq("id", photo.id)
        .eq("user_id", currentUserId)
        .select("id")
        .maybeSingle();

      if (deleteError) throw deleteError;

      if (!data) {
        throw new Error("You cannot delete this Gallery post.");
      }

      // Remove the associated image from Storage
      const { error: storageError } = await supabase.storage
        .from(BUCKET)
        .remove([photo.image_auth]);

      if (storageError) {
        console.error("Storage cleanup error:", storageError);
        setError("Post removed, but its image could not be fully cleaned up.");
      }

      setSelected(null);
      await refreshGallery();
    } catch (err) {
      console.error("Gallery deletion error:", err);
      setError(err.message || "The picture could not be removed.");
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
        <span className="gallery-heading-note">
          Collected with a little love ♡
        </span>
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
                <span className="gallery-featured-tag">
                  FRESH FROM THE WALL
                </span>
                <span className="gallery-featured-open">
                  Take a closer look <ArrowUpRight size={16} />
                </span>
              </button>

              <div className="gallery-featured-caption">
                <div>
                  <span className="eyebrow">
                    A FEATURED LITTLE MOMENT
                  </span>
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
        Your creations are shared with the Beyond community. ♡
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

              {selected.user_id === currentUserId && (
                <button
                  className="gallery-delete"
                  onClick={() => handleDelete(selected)}
                  aria-label="Delete picture"
                >
                  <Trash2 size={17} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
