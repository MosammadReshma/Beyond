import { supabase } from "../lib/supabase";
import CodeOfConduct from "./CodeOfConduct";
import alDhafraImage from "../assets/al-dhafra.jpeg";
import beyondLogo from "../assets/logo.png";
import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useOutletContext,
  useNavigate,
} from "react-router-dom";
import {
  Home, Image, BookOpen, Lightbulb, CalendarDays,
  CircleHelp, Globe2, Users, UserRound, LogOut,
  Heart, Sparkles, PenLine, Film, Music, Palette,
  ArrowRight, Plus, Send, Bookmark, Flower2, Menu, X,
  Handshake, ShieldCheck
} from "lucide-react";

import "./Interior.css";
import Partnership from "./Partnership";
import GalleryPage from "./Gallery";
import WorldMap from "./WorldMap";
import alSaduImage from "../assets/al-sadu.jpg";

const communities = [
  { name: "Reading Corner", icon: BookOpen, description: "Books, reviews, favourite authors and reading recommendations.", color: "pink" },
  { name: "The Writing Room", icon: PenLine, description: "Poetry, stories, thoughts and little pieces of imagination.", color: "lavender" },
  { name: "Movie Moments", icon: Film, description: "Films, series, reviews and recommendations.", color: "blue" },
  { name: "Music Box", icon: Music, description: "Songs, playlists and music that means something.", color: "peach" },
  { name: "Creative Corner", icon: Palette, description: "Art, photography, crafts and creative experiments.", color: "yellow" },
  { name: "Just for Fun", icon: Sparkles, description: "Little interests, hobbies and discoveries.", color: "green" },
];

const navigation = [
  { label: "Commons", path: "/community", icon: Home },
  { label: "Our Journal", path: "/journal", icon: BookOpen },
  { label: "Inspiration Board", path: "/inspiration", icon: Lightbulb },
  { label: "Gallery", path: "/gallery", icon: Image },
  { label: "Around the Globe", path: "/globe", icon: Globe2 },
  { label: "Daily Questions", path: "/questions", icon: CircleHelp },
  { label: "Calendar", path: "/calendar", icon: CalendarDays },
  { label: "Founders' Desk", path: "/founders", icon: Users },
{ label: "Our Partners", path: "/partners", icon: Handshake },
{ label: "Code of Conduct", path: "/code-of-conduct", icon: ShieldCheck },
{ label: "About Us", path: "/about", icon: Heart },
];

function getSavedProfile(locationState) {
  if (locationState?.profile) return locationState.profile;

  try {
    return JSON.parse(sessionStorage.getItem("beyondProfile")) || {};
  } catch {
    return {};
  }
}


export function InteriorLayout() {
  const navigate = useNavigate();

const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Logout failed:", error);
    return;
  }

  sessionStorage.removeItem("beyondProfile");
  navigate("/join", { replace: true });
};
  const location = useLocation();
  const [profile, setProfile] = useState(() => getSavedProfile(location.state));
const [menuOpen, setMenuOpen] = useState(false);
const [profileOpen, setProfileOpen] = useState(false);
  useEffect(() => {
  const loadProfile = async () => {
    if (location.state?.profile) {
      const savedProfile = location.state.profile;

      setProfile(savedProfile);
      sessionStorage.setItem(
        "beyondProfile",
        JSON.stringify(savedProfile)
      );
      return;
    }

    const cachedProfile = getSavedProfile(null);

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
      console.error("Could not retrieve profile:", error);
    }

    const metadata = user?.user_metadata || {};

    const recoveredProfile = {
  ...cachedProfile,
  pseudonym:
    location.state?.profile?.pseudonym ||
    metadata.pseudonym ||
    cachedProfile.pseudonym ||
    "",
  bio:
    location.state?.profile?.bio ||
    metadata.bio ||
    cachedProfile.bio ||
    "",
};

    setProfile(recoveredProfile);

    sessionStorage.setItem(
      "beyondProfile",
      JSON.stringify(recoveredProfile)
    );
  };

  loadProfile();
}, [location.state]);

  const username = profile.pseudonym || "";

  return (
    <div className="interior">
      <aside className={`interior-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
  <Link to="/community" className="sidebar-brand-link">
    <img
      src={beyondLogo}
      alt=""
      className="sidebar-butterfly"
    />
    <span>eyond</span>
  </Link>

  <button
    className="close-menu"
    onClick={() => setMenuOpen(false)}
  >
    <X size={19} />
  </button>
</div>

        <p className="sidebar-caption">
          YOUR LITTLE CORNER
        </p>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/community"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} strokeWidth={1.7} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-note">
  <p>
    You are more than any one chapter of your story.
    There is still so much of the world waiting to be discovered.
  </p>
</div>

        <Link to="/" className="sidebar-logout">
          <LogOut size={17} />
          Back to welcome
        </Link>
      </aside>

      {menuOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        />
      )}

      <main className="interior-main">
        <header className="interior-topbar">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={21} />
          </button>

          <span className="topbar-message">
            a little room for all that you are ♡
          </span>

          <button
  type="button"
  className="topbar-profile"
  onClick={() => setProfileOpen(true)}
>
  <div className="topbar-avatar">
    {profile.photo ? (
      <img src={profile.photo} alt="Profile" />
    ) : (
      <span>✿</span>
    )}
  </div>
  <span>{username}</span>
</button>

<button onClick={handleLogout} className="logout-button">
  Log out
</button>
        </header>

{profileOpen && (
  <ProfileEditor
    profile={profile}
    onClose={() => setProfileOpen(false)}
    onSave={(updatedProfile) => {
      setProfile(updatedProfile);
      setProfileOpen(false);
    }}
  />
)}
        <div className="interior-content">
          <Outlet context={{ profile, username }} />
        </div>

        <footer className="interior-footer">
          Your story is still unfolding. Keep discovering, creating and being you. ♡
        </footer>
      </main>
    </div>
  );
}


function ProfileEditor({ profile, onClose, onSave }) {
  const [pseudonym, setPseudonym] = useState(profile.pseudonym || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [interests, setInterests] = useState(profile.interests || []);
  const [purposes, setPurposes] = useState(profile.purposes || []);
  const [photo, setPhoto] = useState(profile.photo || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const updateItem = (setter, items, index, value) => {
    setter(items.map((item, i) => i === index ? value : item));
  };

  const addItem = (setter, items) => {
    setter([...items, ""]);
  };

  const removeItem = (setter, items, index) => {
    setter(items.filter((_, i) => i !== index));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const updatedProfile = {
      ...profile,
      pseudonym: pseudonym.trim(),
      bio: bio.trim(),
      photo,
      interests: interests.map(item => item.trim()).filter(Boolean),
      purposes: purposes.map(item => item.trim()).filter(Boolean),
    };

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          pseudonym: updatedProfile.pseudonym,
          bio: updatedProfile.bio,
          interests: updatedProfile.interests,
          purposes: updatedProfile.purposes,
        },
      });

      if (updateError) throw updateError;

      sessionStorage.setItem(
        "beyondProfile",
        JSON.stringify(updatedProfile)
      );

      onSave(updatedProfile);
    } catch (err) {
      console.error("Profile update failed:", err);
      setError("We couldn't save your changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-modal-overlay">
      <form className="profile-modal" onSubmit={handleSave}>
        <button
          type="button"
          className="profile-close"
          onClick={onClose}
        >
          ×
        </button>

        <span className="eyebrow">YOUR LITTLE CORNER</span>
        <h2>My Profile ♡</h2>
        <p>Edit your details whenever you like.</p>

        <div className="profile-photo-edit">
          {photo ? <img src={photo} alt="Your profile" /> : <span>✿</span>}
          <label>
            Change picture
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          </label>
        </div>

        <div className="profile-field">
          <label>Pseudonym</label>
          <input
            value={pseudonym}
            onChange={(e) => setPseudonym(e.target.value)}
            maxLength={30}
            required
          />
        </div>

        <div className="profile-field">
          <label>About me</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
          />
        </div>

        <div className="profile-field">
          <label>My interests</label>
          <p className="profile-hint">Change, add or remove your interests.</p>

          {interests.map((item, index) => (
            <div className="profile-edit-item" key={index}>
              <input
                value={item}
                onChange={(e) =>
                  updateItem(setInterests, interests, index, e.target.value)
                }
                placeholder="Your interest"
              />
              <button
                type="button"
                onClick={() => removeItem(setInterests, interests, index)}
              >
                ×
              </button>
            </div>
          ))}

          <button
            type="button"
            className="profile-add-button"
            onClick={() => addItem(setInterests, interests)}
          >
            + Add an interest
          </button>
        </div>

        <div className="profile-field">
          <label>What I'm here for</label>
          <p className="profile-hint">You can update your reasons for joining.</p>

          {purposes.map((item, index) => (
            <div className="profile-edit-item" key={index}>
              <input
                value={item}
                onChange={(e) =>
                  updateItem(setPurposes, purposes, index, e.target.value)
                }
                placeholder="What you're here for"
              />
              <button
                type="button"
                onClick={() => removeItem(setPurposes, purposes, index)}
              >
                ×
              </button>
            </div>
          ))}

          <button
            type="button"
            className="profile-add-button"
            onClick={() => addItem(setPurposes, purposes)}
          >
            + Add a purpose
          </button>
        </div>

        {error && <p className="profile-error">{error}</p>}

        <div className="profile-modal-actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save changes ♡"}
          </button>
        </div>
      </form>
    </div>
  );
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
      <span className="heading-decoration">✿</span>
    </div>
  );
}

function readLocal(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// MAIN COMMONS PAGE

export function Commons() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant",
  });
}, []);
  const { profile, username } = useOutletContext();
  const [posts, setPosts] = useState(() => readLocal("beyondPosts", []));
  const [journalEntries] = useState(() =>
    readLocal("beyondJournal", []).filter(
      (entry) => entry.visibility === "public"
    )
  );
  const [newPost, setNewPost] = useState("");

  const firstName = username;

  function shareWithEveryone() {
    if (!newPost.trim()) return;

    const updated = [
      {
        id: Date.now(),
        community: "Commons",
        type: "commons",
        author: username,
        text: newPost.trim(),
        date: new Date().toLocaleDateString(),
        createdAt: Date.now(),
      },
      ...posts,
    ];

    setPosts(updated);
    saveLocal("beyondPosts", updated);
    setNewPost("");
  }

  const feedItems = [
    ...posts.map((post) => ({
      ...post,
      feedType: post.type === "commons" ? "commons" : "inspiration",
      sortDate: post.createdAt || post.id || 0,
    })),
    ...journalEntries.map((entry) => ({
      ...entry,
      feedType: "journal",
      author: entry.author || "A Beyond member",
      sortDate: entry.createdAt || entry.id || 0,
    })),
  ].sort((a, b) => b.sortDate - a.sortDate);

  return (
    <div className="page commons-page">
      <section className="welcome-banner">
        <div>
          <span className="eyebrow">YOUR SPACE, YOUR PACE</span>
          <h1>Hello, {firstName}! <span>✿</span></h1>
          <p>It's lovely to have you here. Make yourself at home.</p>
          {profile.bio && <p className="member-bio">{profile.bio}</p>}
        </div>

        <div className="welcome-art">
          <span className="sun-doodle">☼</span>
          <span className="flower-doodle">✿</span>
          <span className="welcome-heart">♡</span>
          <span className="welcome-note">this is your little corner</span>
        </div>
      </section>

      <section className="commons-compose">
        <span className="eyebrow">A LITTLE SPACE FOR YOUR THOUGHTS</span>
        <h2>Share something with everyone. ✿</h2>
        <p>A thought, a little update, something you discovered or anything you'd like to share.</p>

        <textarea
          rows={4}
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="What's on your mind today?"
        />

        <div className="commons-compose-bottom">
          <span>Your voice belongs here. ♡</span>
          <button
            className="soft-button"
            onClick={shareWithEveryone}
            disabled={!newPost.trim()}
          >
            Share with everyone <Send size={16} />
          </button>
        </div>
      </section>

      <div className="commons-feed-heading">
        <div>
          <span className="eyebrow">LITTLE MOMENTS FROM EVERYWHERE</span>
          <h2>Happening around Beyond</h2>
          <p>A glimpse of what everyone has been sharing.</p>
        </div>
        <span className="commons-heading-flower">✿</span>
      </div>

      <section className="commons-feed">
        <article className="commons-feature-card daily-feed-card">
          <div className="commons-feed-label">
            <span>☼</span>
            <span className="eyebrow">TODAY'S LITTLE QUESTION</span>
          </div>
          <h2>If you could recommend one thing to everyone, what would it be?</h2>
          <p>A book, a film, a song, a place or even a small life lesson.</p>
          <Link to="/questions" className="text-link">
            Answer today's question <ArrowRight size={15} />
          </Link>
        </article>

        <article className="commons-quote-card">
          <span className="quote-decoration">“</span>
          <span className="eyebrow">A LITTLE REMINDER</span>
          <h2>You don't have to bloom at the same time as everyone else.</h2>
          <span className="quote-flower">✿</span>
        </article>

        <div className="commons-feed-subheading">
          <div>
            <span className="eyebrow">FRESH FROM THE COMMUNITY</span>
            <h2>Recent shares</h2>
          </div>
          <span>{feedItems.length} {feedItems.length === 1 ? "post" : "posts"}</span>
        </div>

        {feedItems.length === 0 ? (
          <div className="commons-empty">
            <span>♡</span>
            <h3>It's a fresh little beginning.</h3>
            <p>When members share thoughts, journal reflections and ideas, they'll start appearing here.</p>
          </div>
        ) : (
          feedItems.map((item) => (
            <article className="commons-feed-post" key={`${item.feedType}-${item.id}`}>
              <div className="commons-post-top">
                <span className={`commons-post-icon ${item.feedType}`}>
                  {item.feedType === "journal" ? <BookOpen size={19} /> :
                   item.feedType === "inspiration" ? <Lightbulb size={19} /> :
                   <Users size={19} />}
                </span>
                <div>
                  <strong>{item.author || "A Beyond member"}</strong>
                  <span>
                    {item.feedType === "journal" ? "Shared a journal reflection" :
                     item.feedType === "inspiration" ? `Posted in ${item.community}` :
                     "Shared with everyone"}
                  </span>
                </div>
                <small>{item.date || "Recently"}</small>
              </div>
              <p>{item.text}</p>
              {item.feedType === "journal" && (
                <span className="commons-post-footer">A reflection from Our Journal ♡</span>
              )}
              {item.feedType === "inspiration" && (
                <Link to="/inspiration" className="text-link">
                  Visit Inspiration Board <ArrowRight size={14} />
                </Link>
              )}
            </article>
          ))
        )}

        <article className="commons-gallery-prompt">
          <div>
            <span className="eyebrow">FROM THE GALLERY</span>
            <h2>Little things worth looking at.</h2>
            <p>Discover photographs, artwork and moments shared in our Gallery.</p>
            <Link to="/gallery" className="text-link">
              Wander through the Gallery <ArrowRight size={15} />
            </Link>
          </div>
          <span className="gallery-prompt-art">🎨</span>
        </article>

        <article className="commons-inspiration-prompt">
          <span className="eyebrow">FOLLOW A LITTLE CURIOSITY</span>
          <h2>Something new might be waiting for you.</h2>
          <p>Find a community, explore an interest or create a space of your own.</p>
          <Link to="/inspiration" className="soft-button">
            Visit the Inspiration Board <ArrowRight size={16} />
          </Link>
        </article>
      </section>
    </div>
  );
}
// JOURNAL

export function Journal() {
  const [entries, setEntries] = useState(() =>
    readLocal("beyondJournal", [])
  );

  const [text, setText] = useState("");
  const [visibility, setVisibility] = useState("private");

  function addEntry() {
    if (!text.trim()) return;

    const updated = [
      {
        id: Date.now(),
        text: text.trim(),
        date: new Date().toLocaleDateString(),
        visibility,
      },
      ...entries,
    ];

    setEntries(updated);
    saveLocal("beyondJournal", updated);
    setText("");
    setVisibility("private");
  }

  return (
    <div className="page journal-page">
      <PageHeading
        eyebrow="WORDS FROM WITHIN"
        title="Our Journal"
        description="A little place for your thoughts, memories, stories and everything in between."
      />

      <section className="journal-paper">
        <div className="journal-paper-top">
          <span className="eyebrow">A FRESH PAGE</span>
          <span className="journal-date">
            {new Date().toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        <h2 className="journal-prompt">Dear diary...</h2>

        <textarea
          className="journal-writing-area"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Let your thoughts find their way onto this page..."
          rows={9}
        />

        <div className="journal-privacy">
          <label htmlFor="journal-visibility">
            Who can read this page?
          </label>

          <select
            id="journal-visibility"
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          >
            <option value="private">Private — only me</option>
            <option value="public">Share with Beyond</option>
          </select>

          <p>
            {visibility === "private"
              ? "This entry stays in your personal journal on this device."
              : "This entry will appear as a shared reflection in Beyond on this device."}
          </p>
        </div>

        <div className="journal-actions">
          <span>Your words, your space. ♡</span>

          <button className="soft-button" onClick={addEntry}>
            Save this page <PenLine size={16} />
          </button>
        </div>
      </section>

      <div className="simple-section journal-entries-section">
        <span className="eyebrow">LITTLE PIECES OF YOU</span>
        <h2>Your pages</h2>

        {entries.length === 0 ? (
          <p className="empty-message">
            Your journal is waiting for its first page. ♡
          </p>
        ) : (
          <div className="journal-entries-grid">
            {entries.map((entry) => (
              <article className="journal-entry" key={entry.id}>
                <div className="journal-entry-top">
                  <span className="eyebrow">{entry.date}</span>

                  <span
                    className={`journal-privacy-tag ${
                      entry.visibility === "public" ? "public" : "private"
                    }`}
                  >
                    {entry.visibility === "public"
                      ? "♡ Shared"
                      : "🔒 Private"}
                  </span>
                </div>

                <p>{entry.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
// INSPIRATION BOARD

export function Inspiration() {
  const { username } = useOutletContext();

  const [allCommunities, setAllCommunities] = useState(() =>
    readLocal("beyondCommunities", communities)
  );
  const [selected, setSelected] = useState(null);
  const [posts, setPosts] = useState(() => readLocal("beyondPosts", []));

  const [text, setText] = useState("");
  const [newSpaceName, setNewSpaceName] = useState("");
  const [newSpaceDescription, setNewSpaceDescription] = useState("");
  const [showCreateSpace, setShowCreateSpace] = useState(false);

  const currentCommunity = allCommunities.find(
    (community) => community.name === selected
  );

  const CommunityIcon = currentCommunity?.icon || Sparkles;

  function createSpace() {
    const name = newSpaceName.trim();
    const description = newSpaceDescription.trim();

    if (!name) return;

    const alreadyExists = allCommunities.some(
      (community) => community.name.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      alert("A space with that name already exists. Try another name!");
      return;
    }

    const colours = ["pink", "lavender", "blue", "peach", "yellow", "green"];
    const newSpace = {
      name,
      description: description || "A little space for people who love this interest.",
      color: colours[allCommunities.length % colours.length],
      icon: Sparkles,
      createdBy: username,
    };

    const updated = [...allCommunities, newSpace];

    setAllCommunities(updated);
    saveLocal("beyondCommunities", updated);
    setNewSpaceName("");
    setNewSpaceDescription("");
    setShowCreateSpace(false);
    setSelected(name);
  }

  function addPost() {
    if (!text.trim() || !selected) return;

    const updated = [
      {
        id: Date.now(),
        community: selected,
        text: text.trim(),
        author: username,
        date: new Date().toLocaleDateString(),
        createdAt: Date.now(),
      },
      ...posts,
    ];

    setPosts(updated);
    saveLocal("beyondPosts", updated);
    setText("");
  }

  const communityPosts = posts.filter(
    (post) => post.community === selected
  );

  return (
    <div className="page inspiration-page">
      <PageHeading
        eyebrow="FOLLOW YOUR CURIOSITY"
        title="The Inspiration Board"
        description="A collection of little worlds, built around the things we love."
      />

      {!selected ? (
        <>
          <div className="section-intro">
            <h2>Find a corner that feels like yours.</h2>
            <p>Choose a space to explore its recommendations, ideas and creations.</p>
          </div>

          <div className="community-grid">
            {allCommunities.map((community) => {
              const Icon = community.icon || Sparkles;
              const count = posts.filter(
                (post) => post.community === community.name
              ).length;

              return (
                <button
                  className={`community-card ${community.color || "lavender"}`}
                  key={community.name}
                  onClick={() => setSelected(community.name)}
                >
                  <span className="community-icon"><Icon size={25} /></span>
                  <h3>{community.name}</h3>
                  <p>{community.description}</p>
                  <span className="community-count">
                    {count} shared {count === 1 ? "post" : "posts"}
                  </span>
                  <span className="community-arrow"><ArrowRight size={18} /></span>
                </button>
              );
            })}
          </div>

          <section className="create-space-panel">
            <div className="create-space-art">✧</div>
            <div className="create-space-copy">
              <span className="eyebrow">YOUR IDEAS CAN GROW HERE</span>
              <h2>Can't find your kind of corner?</h2>
              <p>
                Create a space around absolutely any interest.
                Give it a name, describe what it's about and invite others
                to share the things they love.
              </p>
              <button
                className="soft-button"
                onClick={() => setShowCreateSpace(!showCreateSpace)}
              >
                {showCreateSpace ? "Close" : "Create a new space"}
                {showCreateSpace ? <X size={16} /> : <Plus size={16} />}
              </button>
            </div>
          </section>

          {showCreateSpace && (
            <section className="create-space-form">
              <span className="eyebrow">A BRAND NEW LITTLE WORLD</span>
              <h2>What shall we call it?</h2>

              <label htmlFor="new-space-name">Space name</label>
              <input
                id="new-space-name"
                value={newSpaceName}
                onChange={(e) => setNewSpaceName(e.target.value)}
                placeholder="e.g. The Photography Nook"
                maxLength={45}
              />

              <label htmlFor="new-space-description">What's this space about?</label>
              <textarea
                id="new-space-description"
                rows={3}
                value={newSpaceDescription}
                onChange={(e) => setNewSpaceDescription(e.target.value)}
                placeholder="Tell everyone what they can share here..."
                maxLength={180}
              />

              <div className="create-space-actions">
                <span>Make it a welcoming place for everyone. ♡</span>
                <button
                  className="soft-button"
                  onClick={createSpace}
                  disabled={!newSpaceName.trim()}
                >
                  Create this space <Sparkles size={16} />
                </button>
              </div>
            </section>
          )}

          <div className="soft-panel board-note">
            <Flower2 size={25} />
            <div>
              <h2>And this is only the beginning...</h2>
              <p>Every new interest can have its own little world here.</p>
            </div>
          </div>
        </>
      ) : currentCommunity ? (
        <section className="community-detail">
          <button className="back-link" onClick={() => setSelected(null)}>
            ← All spaces
          </button>

          <div className={`community-detail-banner ${currentCommunity.color || "lavender"}`}>
            <span className="community-detail-icon">
              <CommunityIcon size={30} />
            </span>

            <span className="eyebrow">A LITTLE WORLD OF ITS OWN</span>
            <h2>{currentCommunity.name}</h2>
            <p>{currentCommunity.description}</p>

            <span className="community-handwritten">
              made for the things we love ♡
            </span>
          </div>

          <div className="community-detail-intro">
            <h3>Something on your mind?</h3>
            <p>
              Share a recommendation, a creation, a thought or something
              you think someone here might enjoy.
            </p>
          </div>

          <div className="community-post-composer">
            <textarea
              rows={5}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Share something with ${currentCommunity.name}...`}
            />

            <div className="composer-bottom">
              <span>Every little contribution adds something special. ✿</span>
              <button
                className="soft-button"
                onClick={addPost}
                disabled={!text.trim()}
              >
                Share with community <Send size={16} />
              </button>
            </div>
          </div>

          <div className="community-posts-area">
            <span className="eyebrow">FROM THE COMMUNITY</span>
            <h3>Little things shared here</h3>

            {communityPosts.length === 0 ? (
              <div className="community-empty">
                <span>✿</span>
                <p>
                  This corner is waiting for its first post.
                  Perhaps yours could be the first?
                </p>
              </div>
            ) : (
              communityPosts.map((post) => (
                <article className="community-post" key={post.id}>
                  <div className="commons-post-top">
                    <span className="commons-post-icon inspiration">
                      <Sparkles size={18} />
                    </span>
                    <div>
                      <strong>{post.author || "A Beyond member"}</strong>
                      <span>{post.date}</span>
                    </div>
                  </div>
                  <p>{post.text}</p>
                </article>
              ))
            )}
          </div>
        </section>
      ) : (
        <div className="community-empty">
          <p>This space could not be found.</p>
          <button className="soft-button" onClick={() => setSelected(null)}>
            Back to all spaces
          </button>
        </div>
      )}
    </div>
  );
}

// DAILY QUESTIONS

export function DailyQuestions() {
  const question = "What is one little thing that made you happy recently?";
  const [answer, setAnswer] = useState(() =>
    localStorage.getItem("beyondDailyAnswer") || ""
  );
  const [saved, setSaved] = useState(false);

  function saveAnswer() {
    localStorage.setItem("beyondDailyAnswer", answer);
    setSaved(true);
  }

  return (
    <div className="page">
      <PageHeading
        eyebrow="A MOMENT TO REFLECT"
        title="Daily Questions"
        description="A small question each day. A hundred different ways to answer."
      />

      <section className="question-card">
        <span className="question-sparkle">✧</span>
        <span className="eyebrow">TODAY'S QUESTION</span>
        <h2>{question}</h2>
        <p>It could be something big, or something very, very small.</p>
        <textarea
          rows={5}
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
            setSaved(false);
          }}
          placeholder="Your answer..."
        />
        <button className="soft-button" onClick={saveAnswer}>
          Save my answer <Heart size={16} />
        </button>
        {saved && <p className="success-note">Your answer has been saved on this device. ♡</p>}
      </section>
    </div>
  );
}

// CALENDAR

export function CalendarPage() {
  return (
    <div className="page">
      <PageHeading
        eyebrow="THINGS TO LOOK FORWARD TO"
        title="Our Calendar"
        description="A little space for upcoming events, activities and moments together."
      />

      <div className="calendar-placeholder">
        <CalendarDays size={42} />
        <h2>Something lovely is coming.</h2>
        <p>Community events and important dates will appear here.</p>
        <span>EVENTS • ACTIVITIES • MEET-UPS</span>
      </div>
    </div>
  );
}

// FOUNDERS' DESK

export function FoundersDesk() {
  return (
    <div className="page">
      <PageHeading
        eyebrow="A NOTE FROM THE PEOPLE BEHIND BEYOND"
        title="The Founders' Desk"
        description="A little introduction to the two people who dreamed this space into being."
      />

     <section className="founders-paper">
  <span className="founders-flower">✿</span>
  <span className="eyebrow">A LETTER FROM THE FOUNDERS</span>
  <h2>Hello, and welcome to Beyond.</h2>

  <p>
    Dear you,
  <p>
    We are Reshma and Sivani, two teenagers who started BEYOND with a simple thought — what if circumstances didn't have to mean missing out? What if, sharing your thoughts doesn't always mean being defined by your diagnosis? What if, even on the days when going out, exploring or being part of the world feels a little harder, there was still somewhere you could go?
  </p>
    Somewhere you could share a little piece of your day, discover a country you've never visited, write something that's been sitting in your heart, find a new interest, or simply spend a few moments feeling part of something.
  </p>

  <p>
   That thought became BEYOND.
  </p>

  <p>
   We know that everyone's story is different. Some chapters are lighter, some are more complicated, and some look nothing like we imagined they would. We don't want to define anyone by those chapters. We don't want this to be a place where you are known only by what you are going through.
  </p>

  <p>
  We want it to be a place where you can be curious, creative, silly, thoughtful, adventurous, quiet, expressive — or simply yourself.
  </p>

  <p>
    Here, you don't have to have an extraordinary story to share. A photograph of your afternoon, a song you can't stop listening to, a memory, a little doodle, or even a hello is enough. The smallest things can become the beginning of a connection.
  </p>

  <p>
  And while we may not have all the answers, we hope we can keep creating little opportunities to make the world feel a little closer. Because we believe there is still so much to discover, so much to experience, and so many wonderful people we have yet to meet.
  </p>

  <p>
    Thank you for finding your way here. Whether you stay for a moment or become part of our little corner of the world, we're glad this path brought you to BEYOND.
  </p>

  <p>
    Here's to the places we'll discover, the stories we'll share, the friendships we'll make, all the things that make life bigger than any one chapter, and 
  </p>


  <p className="founders-signoff">
    With warmth, <br />
    Reshma & Sivani ♡
    <br />
     The ones who go BEYOND
        </p>
      </section>
    </div>
  );
}


// ABOUT US

export function AboutUs() {
  return (
    <div className="page">
      <PageHeading
        eyebrow="THE THOUGHT BEHIND THIS SPACE"
        title="About Beyond"
        description="A place to discover, express, connect and go a little beyond."
      />

      <section className="about-hero">
        <span className="about-doodle">♡ ✿ ♡</span>
        <h2>There is more to every person than what the world sees.</h2>
        <p>
        BEYOND is a digital community for people around the globe living with cancer, chronic illnesses, and other long-term conditions that may limit their everyday social participation.
We believe that a person's circumstances should never define the size of their world.
        </p>
      </section>

      <div className="about-grid">
        <article className="about-card">
          <span>✧</span>
          <h2>Why we began</h2>
          <p>
          We want to create a space where people can express themselves freely, share experiences, discover interests, explore creativity, celebrate small achievements, and inspire one another beyond their conditions.
          </p>
        </article>

        <article className="about-card">
          <span>♡</span>
          <h2>Our vision</h2>
          <p>
            A world where everyone can find a place to belong equally, express
            themselves freely and discover new possibilities through
            meaningful connections.
          </p>
        </article>

        <article className="about-card">
          <span>✿</span>
          <h2>Our mission</h2>
          <p>
            To create a welcoming community that brings people together
            through creativity, shared interests, cultural discovery and
            everyday moments of inspiration.
          </p>
        </article>
      </div>
    </div>
  );
}

// AROUND THE GLOBE


// AROUND THE GLOBE


function CulturePhoto({ src, alt, label, credit }) {
  return (
    <article className="culture-photo-card">
      <div className="culture-photo-frame">
        <img src={src} alt={alt} loading="lazy" />
        <span className="culture-photo-doodle">✧</span>
      </div>
      <div className="culture-photo-caption">
        <span>{label}</span>
        <small>{credit}</small>
      </div>
    </article>
  );
}

function CountryContributions({ country, username }) {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Places");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
const filteredPosts = posts.filter(
  (post) => post.category === category
);

  async function loadPosts() {
    const { data, error } = await supabase
      .from("globe_posts")
      .select("*")
      .eq("country", country)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("We couldn't load contributions just now.");
      console.error("Globe posts:", error);
      return;
    }

    setPosts(data || []);
  }

  useEffect(() => {
    if (country) loadPosts();
  }, [country]);

  async function submitContribution(event) {
    event.preventDefault();

    if (!title.trim()) {
      setMessage("Please add a title.");
      return;
    }

    setLoading(true);
    setMessage("");

    let photoUrl = null;

    try {
      const {
  data: { user },
  error: userError,
} = await supabase.auth.getUser();

if (userError || !user) {
  throw new Error("Your community session could not be found. Please return to the Commons and try again.");
}

const savedProfile = getSavedProfile();

const contributorName =
  username?.trim() ||
  savedProfile.pseudonym?.trim() ||
  user.user_metadata?.pseudonym?.trim() ||
  "Beyond community member";
      if (photo) {
        if (!photo.type.startsWith("image/")) {
          throw new Error("Please choose an image file.");
        }

        if (photo.size > 5 * 1024 * 1024) {
          throw new Error("Please choose an image smaller than 5 MB.");
        }

        const safeName = photo.name.replace(/[^a-zA-Z0-9._-]/g, "-");
        const filePath = `around-the-globe/${Date.now()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from("beyond-gallery")
          .upload(filePath, photo, {
            contentType: photo.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("beyond-gallery")
          .getPublicUrl(filePath);

        photoUrl = urlData.publicUrl;
      }

      const { error: insertError } = await supabase
        .from("globe_posts")
        .insert({
          country,
          category,
          title: title.trim(),
          description: description.trim() || null,
          photo_url: photoUrl,
          pseudonym: contributorName,
          created_at: new Date().toISOString(),
        });

      if (insertError) throw insertError;

     setTitle("");
setDescription("");
      setPhoto(null);
      setMessage("Your contribution has been shared!");

      const fileInput = document.getElementById("globe-contribution-photo");
      if (fileInput) fileInput.value = "";

      await loadPosts();
    } catch (error) {
      console.error("Contribution error:", error);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="globe-contributions">
      <div className="globe-contributions-heading">
        <span className="globe-section-eyebrow">A little piece of home</span>
        <h2>Share with the world</h2>
        <p>
          Share a place, tradition, celebration or piece of creativity
          that makes this country special to you.
        </p>
      </div>

      <form className="globe-contribution-form" onSubmit={submitContribution}>
        <label>
          Give your contribution a title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. A festival I'll always remember"
            maxLength={100}
            required
          />
        </label>

<div className="globe-category-picker">
  <span className="globe-category-label">
    What would you like to share?
  </span>

  <div className="globe-category-tiles">
    {[
      { name: "Food", emoji: "🍲", detail: "Recipes & flavours" },
      { name: "Places", emoji: "🏞️", detail: "Places & landscapes" },
      { name: "Art", emoji: "🎨", detail: "Creativity & crafts" },
      { name: "Festivals", emoji: "🎉", detail: "Celebrations & traditions" },
    ].map((item) => (
      <button
        type="button"
        key={item.name}
        className={`globe-category-tile ${
          category === item.name ? "active" : ""
        }`}
        onClick={() => setCategory(item.name)}
      >
        <span className="globe-category-emoji">{item.emoji}</span>
        <strong>{item.name}</strong>
        <small>{item.detail}</small>
      </button>
    ))}
  </div>
</div>

        <label>
          Tell us about it
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Share the story behind it..."
            rows={4}
            maxLength={1500}
          />
        </label>

        <label>
          Add a photograph (optional, max 5 MB)
          <input
            id="globe-contribution-photo"
            type="file"
            accept="image/*"
            onChange={(event) => setPhoto(event.target.files?.[0] || null)}
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Sharing..." : "Share your contribution"}
        </button>

        {message && <p role="status">{message}</p>}
      </form>

      <div className="globe-contribution-list">
       <h3>Stories in {category}</h3>
        {filteredPosts.length === 0 ? (
          <p className="globe-no-contributions">
            No stories have been shared here yet. You could be the first!
          </p>
        ) : (
          <div className="globe-contribution-grid">
           {filteredPosts.map((post) => (
              <article className="globe-contribution-card" key={post.id}>
                {post.photo_url && (
                  <img src={post.photo_url} alt={post.title} />
                )}
                <span>{post.category}</span>
                <h4>{post.title}</h4>
                {post.description && <p>{post.description}</p>}
                <small>Shared by {post.pseudonym}</small>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function AroundTheGlobe() {
   const [username, setUsername] = useState(
  () => getSavedProfile().pseudonym || ""
);

useEffect(() => {
  let active = true;

  async function loadUsername() {
    const savedProfile = getSavedProfile();

    const { data: { user } } = await supabase.auth.getUser();

    const pseudonym =
      savedProfile.pseudonym ||
      user?.user_metadata?.pseudonym ||
      "";

    if (active) {
      setUsername(pseudonym);
    }
  }

  loadUsername();

  return () => {
    active = false;
  };
}, []);
  const starterCountries = [
    {
      country: "United Arab Emirates",
      code: "UAE",
      emoji: "🇦🇪",
      detail: "Our home. A land of desert landscapes, deep-rooted heritage and stories worth sharing.",
      founderSpace: true,
      featured: true,
    },
    {
      country: "India",
      code: "IND",
      emoji: "🇮🇳",
      detail: "A colourful collection of regional traditions, art, celebrations and everyday stories.",
      founderSpace: true,
      featured: false,
    },
    {
      country: "Bangladesh",
      code: "BGD",
      emoji: "🇧🇩",
      detail: "Discover river life, Bengali art, literature, crafts and cultural memories.",
      founderSpace: true,
      featured: false,
    },
  ];

const [countries, setCountries] = useState(starterCountries);
const [selectedCountry, setSelectedCountry] = useState(null);

async function loadCountries() {
  const { data, error } = await supabase
    .from("globe_countries")
    .select("country")
    .order("country");

  if (error) {
    console.error("Could not load globe countries:", error);
    return;
  }

  const sharedCountries = (data || []).map((item) => {
    const existing = starterCountries.find(
      (place) =>
        place.country.toLowerCase() === item.country.toLowerCase()
    );

    return existing || {
      country: item.country,
      code: "NEW",
      emoji: "🌍",
      detail:
        "A community-created space, ready to grow through stories and discoveries.",
      founderSpace: false,
      featured: false,
    };
  });

  // Keep the featured countries first, followed by community countries.
  const orderedCountries = [
    ...starterCountries.filter((starter) =>
      sharedCountries.some(
        (place) => place.country === starter.country
      )
    ),
    ...sharedCountries.filter(
      (place) =>
        !starterCountries.some(
          (starter) => starter.country === place.country
        )
    ),
  ];

  setCountries(orderedCountries);
}

useEffect(() => {
  loadCountries();

  const channel = supabase
    .channel("globe-countries-updates")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "globe_countries",
      },
      () => loadCountries()
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, []);

const [newCountry, setNewCountry] = useState("");
  const [festivalStop, setFestivalStop] = useState("village");

 async function addCountry(countryName = newCountry) {
  const name = countryName.trim();

  if (!name) return;

  const alreadyExists = countries.some(
    (place) =>
      place.country.toLowerCase() === name.toLowerCase()
  );

  if (alreadyExists) {
    setSelectedCountry(
      countries.find(
        (place) =>
          place.country.toLowerCase() === name.toLowerCase()
      ).country
    );
    return;
  }

  const { error } = await supabase
    .from("globe_countries")
    .insert({ country: name });

  // A duplicate means the country is already shared.
  if (error && error.code !== "23505") {
    console.error("Could not add country:", error);
    alert("We couldn't add this country. Please try again.");
    return;
  }

  await loadCountries();
  setSelectedCountry(name);
  setNewCountry("");
}
   
  const selectedPlace = countries.find(
    (place) =>
      place.country.toLowerCase() ===
      (selectedCountry || "").toLowerCase()
  );

  function getCountryTheme(country) {
    const name = country.toLowerCase();

    if (name.includes("united arab emirates")) return "uae-theme";
    if (name === "india") return "india-theme";
    if (name === "bangladesh") return "bangladesh-theme";

    return "new-country-theme";
  }

  const festivalAreas = {
    village: {
      title: "Liwa Village",
      subtitle: "A place to experience the festival's heritage and community atmosphere.",
      icon: "🏘️",
      details: [
        "Explore traditional crafts and cultural displays.",
        "Discover local food, hospitality and festival experiences.",
        "Learn about the people and stories behind the region.",
      ],
    },
    moreeb: {
      title: "Tal Moreeb",
      subtitle: "Discover one of the most recognisable landmarks of the Liwa desert.",
      icon: "🏜️",
      details: [
        "Learn about the famous Moreeb Dune.",
        "Discover the desert landscape and its significance.",
        "Explore the motorsport heritage associated with the festival.",
      ],
    },
    heritage: {
      title: "Heritage Corner",
      subtitle: "A closer look at traditions passed down through generations.",
      icon: "🧵",
      details: [
        "Discover Al Sadu weaving and traditional crafts.",
        "Explore falconry and camel heritage.",
        "Learn about Emirati hospitality, poetry and cultural practices.",
      ],
    },
    evenings: {
      title: "Festival Evenings",
      subtitle: "The atmosphere, performances and shared moments of Liwa.",
      icon: "🌙",
      details: [
        "Discover cultural performances and entertainment.",
        "Explore the festival's evening atmosphere.",
        "Share photographs and memories from festival visits.",
      ],
    },
  };

  if (selectedCountry && !selectedPlace) {
    return (
      <div className="page globe-country-page">
        <button
          className="back-link"
          onClick={() => setSelectedCountry(null)}
        >
          ← Back to Around the Globe
        </button>

        <section className="globe-new-country">
          <span>🌍</span>
          <span className="eyebrow">A NEW LITTLE WORLD</span>
          <h1>{selectedCountry}</h1>
          <p>
            This country doesn't have a Beyond space yet.
            Would you like to help create its first little corner?
          </p>
          <button
            className="soft-button"
            onClick={() => addCountry(selectedCountry)}
          >
            Create this country space <Plus size={16} />
          </button>
        </section>
      </div>
    );
  }

  if (selectedPlace) {
    const theme = getCountryTheme(selectedPlace.country);
    const isUAE = theme === "uae-theme";
    const isIndia = theme === "india-theme";
    const isBangladesh = theme === "bangladesh-theme";

    return (
      <div className={`page globe-country-page ${theme}`}>
        <button
          className="back-link"
          onClick={() => setSelectedCountry(null)}
        >
          ← Back to Around the Globe
        </button>

        {isUAE ? (
          <>
            <section className="uae-country-banner">
              <div className="uae-banner-content">
                <span className="globe-country-kicker">
                  ✧ OUR HOME · UNITED ARAB EMIRATES
                </span>
                <h1>The UAE</h1>
                <p>
                  Between the golden dunes and the blue waters,
                  a story of heritage, hospitality, ambition and home.
                </p>
                <div className="uae-banner-tags">
                  <span>Heritage</span>
                  <span>Al Dhafra</span>
                  <span>Traditions</span>
                  <span>Our stories</span>
                </div>
              </div>
              <div className="uae-banner-art">
                <span>☼</span>
                <span>🏜️</span>
                <span>✧</span>
              </div>
            </section>


<section className="culture-photo-intro uae-photo-intro">
  <div className="culture-photo-heading">
    <span className="globe-section-label">A GLIMPSE OF HOME</span>
    <h2>Little moments, beautiful traditions.</h2>
    <p>
      Look closer. Every landscape, craft and gathering
      has a story of its own.
    </p>
    <span className="culture-doodle doodle-one">✿</span>
    <span className="culture-doodle doodle-two">☼</span>
  </div>

  <div className="culture-photo-grid uae-photo-grid">
    <CulturePhoto
      src="https://www.travelsdubai.com/digital_images/large/2025-08-06/inside-ezba-where-sustainability-meets-tradition-in-abu-dhabi-s-liwa-desert-1754463167-7210.jpg"
      alt="A traditional Emirati majlis with patterned carpets and coffee"
      label="The warmth of a majlis"
      credit="Photo: Travels Dubai"
    />


<CulturePhoto
  src={alSaduImage}
  alt="Traditional Emirati Al Sadu weaving"
  label="Threads of heritage"
  credit="Photo: add the original photographer/source"
 />


    <CulturePhoto
      src="https://media.assettype.com/gulfnews/import/2016/7/28/1_16a080e6d3b.1869896_2107677495_16a080e6d3b_large.jpg?auto=format%2Ccompress&enlarge=true&fit=max&h=675&w=1200"
      alt="Traditional palm-frond weaving at a Liwa festival"
      label="Crafts of Liwa"
      credit="Photo: Gulf News"
    />
  </div>
</section>


            <section className="uae-introduction">
              <div>
                <span className="globe-section-label">
                  A PLACE WITH A STORY
                </span>
                <h2>Welcome to our home, the UAE.</h2>
              </div>
              <p>
                This is a space to explore the United Arab Emirates
                beyond its famous skylines: its landscapes, communities,
                heritage, traditions, creativity and everyday life.
                Every corner has something to teach us.
              </p>
            </section>

            <section className="uae-featured-region">
            <div className="uae-region-art">
  <img
    src={alDhafraImage}
    alt="The historic oasis and desert landscape of Liwa, Al Dhafra"
  />
  <small className="uae-photo-credit">
    Photo: <a href="SOURCE_URL" target="_blank" rel="noreferrer">
      Image source
    </a>
  </small>
</div>
              <div className="uae-region-copy">
                <span className="globe-section-label">
                  OUR FEATURED REGION
                </span>
                <h2>Al Dhafra</h2>
                <p>
                  A region of vast desert landscapes, oases,
                  coastal communities and deep-rooted heritage.
                  Discover the places, people and traditions that
                  make Al Dhafra special.
                </p>
                <div className="uae-mini-tags">
                  <span>Liwa</span>
                  <span>Madinat Zayed</span>
                  <span>Desert heritage</span>
                  <span>Coastal life</span>
                </div>
              </div>
            </section>

            <section className="uae-festival-section">
              <div className="uae-section-heading">
                <span className="globe-section-label">
                  STEP INTO THE DESERT
                </span>
                <h2>A virtual Liwa Festival ✧</h2>
                <p>
                  Explore the festival through its places, heritage
                  and experiences, wherever you are.
                </p>
              </div>

              <div className="festival-explorer">
                <div className="festival-tabs">
                  <button
                    className={festivalStop === "village" ? "active" : ""}
                    onClick={() => setFestivalStop("village")}
                  >
                    🏘️ Village
                  </button>
                  <button
                    className={festivalStop === "moreeb" ? "active" : ""}
                    onClick={() => setFestivalStop("moreeb")}
                  >
                    🏜️ Tal Moreeb
                  </button>
                  <button
                    className={festivalStop === "heritage" ? "active" : ""}
                    onClick={() => setFestivalStop("heritage")}
                  >
                    🧵 Heritage
                  </button>
                  <button
                    className={festivalStop === "evenings" ? "active" : ""}
                    onClick={() => setFestivalStop("evenings")}
                  >
                    🌙 Evenings
                  </button>
                </div>

                <div className="festival-stop-content">
                  <span className="festival-stop-icon">
                    {festivalAreas[festivalStop].icon}
                  </span>
                  <div>
                    <span className="globe-section-label">
                      YOUR FESTIVAL STOP
                    </span>
                    <h3>{festivalAreas[festivalStop].title}</h3>
                    <p>{festivalAreas[festivalStop].subtitle}</p>
                    <ul>
                      {festivalAreas[festivalStop].details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="festival-disclaimer">
                  A cultural discovery experience inspired by Liwa Festival.
                  This is not a live festival schedule or an official festival
                  booking service.
                </p>
              </div>
            </section>

            <section className="uae-discover-section">
              <div className="uae-section-heading">
                <span className="globe-section-label">
                  THE MANY SIDES OF OUR HOME
                </span>
                <h2>Explore Emirati heritage</h2>
                <p>
                  A collection of traditions, knowledge and cultural
                  practices to discover and celebrate.
                </p>
              </div>

              <div className="uae-heritage-grid">
                <article>
                  <span>☕</span>
                  <h3>Hospitality & majlis</h3>
                  <p>
                    Arabic coffee, dates, welcoming guests and the
                    traditions of gathering together.
                  </p>
                </article>
                <article>
                  <span>🧵</span>
                  <h3>Al Sadu & Al Talli</h3>
                  <p>
                    Traditional weaving and embroidery, patterns,
                    craftsmanship and skills passed between generations.
                  </p>
                </article>
                <article>
                  <span>🦅</span>
                  <h3>Falconry</h3>
                  <p>
                    Discover the history and cultural significance
                    of falconry in the UAE.
                  </p>
                </article>
                <article>
                  <span>🐪</span>
                  <h3>Camels & desert life</h3>
                  <p>
                    Explore camel heritage, desert knowledge and
                    the relationship between people and the land.
                  </p>
                </article>
                <article>
                  <span>🎶</span>
                  <h3>Poetry & performing arts</h3>
                  <p>
                    Discover Nabati poetry, traditional music,
                    dance and storytelling.
                  </p>
                </article>
                <article>
                  <span>🌊</span>
                  <h3>Maritime heritage</h3>
                  <p>
                    Learn about coastal communities, fishing,
                    pearl diving and traditional boats.
                  </p>
                </article>
              </div>
            </section>

            <section className="uae-food-section">
              <div>
                <span className="globe-section-label">
                  A TASTE OF HOME
                </span>
                <h2>Food & hospitality</h2>
                <p>
                  Discover Emirati food culture, traditional dishes,
                  dates, coffee and the stories that make sharing
                  a meal meaningful.
                </p>
              </div>
              <div className="uae-food-chips">
                <span>🍚 Machboos</span>
                <span>🥘 Harees</span>
                <span>🍞 Regag</span>
                <span>☕ Gahwa</span>
                <span>🌴 Dates</span>
                <span>🍯 Luqaimat</span>
              </div>
            </section>

            <section className="uae-places-section">
              <div className="uae-section-heading">
                <span className="globe-section-label">
                  PLACES & LANDSCAPES
                </span>
                <h2>There is so much to discover.</h2>
              </div>
              <div className="uae-place-grid">
                <article>
                  <span>🏜️</span>
                  <h3>Liwa & the Empty Quarter</h3>
                  <p>Desert landscapes, dunes and oasis heritage.</p>
                </article>
                <article>
                  <span>🌴</span>
                  <h3>Al Ain</h3>
                  <p>Oases, forts and the cultural landscape of the region.</p>
                </article>
                <article>
                  <span>🏛️</span>
                  <h3>Abu Dhabi</h3>
                  <p>Heritage, architecture, art and modern life.</p>
                </article>
                <article>
                  <span>🌊</span>
                  <h3>The coast</h3>
                  <p>Marine heritage, islands and coastal communities.</p>
                </article>
              </div>
            </section>

            <section className="uae-contribute-section">
              <span className="globe-section-label">
                THIS IS OUR SHARED SPACE
              </span>
              <h2>Help tell the story of the UAE.</h2>
              <p>
                Have a photograph from Liwa? A family recipe?
                A tradition you want others to know about?
                A favourite place in the Emirates?
              </p>
              <div className="uae-contribute-actions">
                <Link to="/gallery" className="soft-button">
                  Visit the Gallery <ArrowRight size={16} />
                </Link>
                <Link to="/inspiration" className="soft-button">
                  Share an idea <ArrowRight size={16} />
                </Link>
              </div>
            </section>
            <CountryContributions country={selectedPlace.country} username={username} />
          </>
        ) : (
          <section className={`globe-other-country ${theme}`}>
            <div className="other-country-banner">
              <span>{selectedPlace.emoji}</span>
              <span className="globe-country-kicker">
                {isIndia ? "A LAND OF MANY STORIES" :
                 isBangladesh ? "RIVERS, ROOTS & STORIES" :
                 "A COMMUNITY COUNTRY SPACE"}
              </span>
              <h1>{selectedPlace.country}</h1>
              <p>{selectedPlace.detail}</p>
            </div>

<div className="culture-photo-intro other-country-photo-intro">
  <div className="culture-photo-heading">
    <span className="globe-section-label">
      {isIndia ? "COLOURS OF INDIA" :
       isBangladesh ? "LIFE ALONG THE RIVERS" :
       "A GLIMPSE OF THIS PLACE"}
    </span>

    <h2>
      {isIndia
        ? "A thousand colours, a thousand stories."
        : isBangladesh
        ? "Where rivers carry stories."
        : "Discover the little details."}
    </h2>

    <p>
      {isIndia
        ? "From lively markets to music, crafts and celebrations, discover the many different worlds within India."
        : isBangladesh
        ? "Explore the landscapes, craftsmanship and everyday moments that make Bangladesh special."
        : "A little visual journey through this country's culture and everyday life."}
    </p>
    <span className="culture-doodle doodle-one">✿</span>
    <span className="culture-doodle doodle-two">✧</span>
  </div>

  <div className="culture-photo-grid">
    {isIndia ? (
      <>
        <CulturePhoto
          src="https://www.orientrailjourneys.com/storage/blogs/87b2aa2b12f00142848e4086b0627ddc.jpeg"
          alt="A colourful traditional craft market in Rajasthan"
          label="Colours of the bazaar"
          credit="Photo: Orient Rail Journeys"
        />

        <CulturePhoto
          src="https://www.goldentriangletoursinindia.com/blog_images/culture-of-rajasthan.webp"
          alt="A traditional Rajasthani cultural performance"
          label="Music, dance and celebration"
          credit="Photo: Golden Triangle Tours"
        />
      </>
    ) : isBangladesh ? (
      <>
        <CulturePhoto
          src="https://n1info.rs/media/original_images/1682625253-bangladesh-g136406b61_1920-1024x732.jpg"
          alt="Traditional boats on a river in Bangladesh"
          label="Life along the rivers"
          credit="Photo: N1"
        />

        <CulturePhoto
          src="https://bdfashionarchive.com/wp-content/uploads/2020/07/1-Nakshi-Katha-3.jpg"
          alt="A traditional Nakshi Kantha embroidered textile"
          label="Stories stitched into cloth"
          credit="Photo: Bangladesh Fashion Archive"
        />
      </>
    ) : null}
  </div>
</div>

            <div className="other-country-welcome">
              <span className="globe-section-label">
                DISCOVER THIS LITTLE WORLD
              </span>
              <h2>
                {isIndia ? "So many cultures, one incredible country." :
                 isBangladesh ? "A country shaped by rivers and stories." :
                 `Welcome to ${selectedPlace.country}.`}
              </h2>
              <p>
                This space is ready to grow through the people who
                know this country. Share its traditions, local places,
                celebrations, food, art, photographs and memories.
              </p>
            </div>

            <div className="other-country-topics">
              {(isIndia
                ? [
                    ["🎨", "Arts & textiles", "Discover regional art, textiles, crafts and creative traditions."],
                    ["🎉", "Festivals", "Explore celebrations and the many ways communities come together."],
                    ["🍲", "Food & flavours", "Discover regional dishes, ingredients and food stories."],
                    ["🏛️", "Places & history", "Explore landscapes, architecture and historical places."],
                  ]
                : isBangladesh
                ? [
                    ["🌊", "Rivers & landscapes", "Discover the rivers, countryside and natural beauty."],
                    ["🧵", "Arts & crafts", "Explore Nakshi Kantha, textiles and traditional crafts."],
                    ["📚", "Language & literature", "Discover Bengali literature, poetry and language heritage."],
                    ["🎉", "Festivals & traditions", "Explore celebrations, music, food and community traditions."],
                  ]
                : [
                    ["🎨", "Arts & crafts", "Discover creative traditions and local crafts."],
                    ["🎉", "Celebrations", "Explore festivals and community gatherings."],
                    ["🍲", "Food & culture", "Share dishes, recipes and food memories."],
                    ["📍", "Places & stories", "Discover local places and personal experiences."],
                  ]
              ).map(([icon, title, description]) => (
                <article key={title}>
                  <span>{icon}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>

            <div className="other-country-bottom">
              <h2>Every story adds something.</h2>
              <p>
                Help this country space grow with your own memories,
                discoveries, photographs and recommendations.
              </p>
              <Link to="/gallery" className="soft-button">
                Explore the Gallery <ArrowRight size={16} />
              </Link>
            </div>
            <CountryContributions country={selectedPlace.country} username={username} />
          </section>
        )}
      </div>
    );
  }

  
return (
  <div className="page globe-page">

    <PageHeading
      eyebrow="LET CURIOSITY TAKE YOU PLACES"
      title="Around the Globe"
      description="Every place has a story. Explore the world through the people, traditions and memories that make it special."
    />

    {/* INTRODUCTION BOX */}
    <section className="around-globe-intro">

      <div className="around-globe-quote">
        “If you can't go out into the world, let the world come to you.”
      </div>

      <h2>A world beyond distance</h2>

      <p>
        Around the Globe is a little window into the world, created
        for those whose journeys may not always take them far from
        home. Through cultures, traditions, celebrations, places
        and stories shared by people across the globe, it brings
        the world closer, one discovery at a time.
      </p>

      <p>
        We wanted to find a way to share a little piece of our home,
        the UAE, with you, especially knowing that some of you may
        not always have the opportunity to visit in person. This
        became our way of bringing our home to you, while creating
        a space for you to introduce your homes to us too. Through
        your stories, traditions and everyday experiences, we can
        discover the world through one another.
      </p>

      <p>
        Whether it's exploring a festival in another country,
        learning about a tradition, discovering a beautiful place
        or experiencing someone's everyday life, there's always
        something new to discover.
      </p>

      <p className="around-globe-closing">
        Because exploration isn't only about how far you travel.
        It's about how much of the world you get to experience.
      </p>

    </section>

    {/* SEPARATE MAP SECTION */}
    <section className="world-map-section">

        <div className="world-map-heading">
          <div>
            <span className="eyebrow">YOUR PASSPORT TO THE WORLD</span>
            <h2>Where shall we go today?</h2>
            <p>Choose a country on the map to step into its little world.</p>
          </div>
          <span className="map-doodle">✧ 🌍 ✧</span>
        </div>

        <WorldMap
          countries={countries}
          onSelect={setSelectedCountry}
        />
      </section>

      <section className="country-list-section globe-country-list">
        <div className="country-list-heading">
          <div>
            <span className="eyebrow">LITTLE WORLDS TO EXPLORE</span>
            <h2>Country spaces</h2>
          </div>
          <span className="country-count">{countries.length} spaces</span>
        </div>

        <div className="globe-country-cards">
          {countries.map((place) => {
            const theme = getCountryTheme(place.country);

return (
  <button
    type="button"
    className={`globe-country-card ${theme} ${
                  place.featured ? "globe-featured-country-card" : ""
                }`}
                key={place.country}
                onClick={() => setSelectedCountry(place.country)}
              >
                <span className="globe-card-emoji">{place.emoji}</span>
                {place.featured && (
                  <span className="globe-card-label">✧ OUR HOME</span>
                )}
                <h3>{place.country}</h3>
                <p>{place.detail}</p>
                <span className="globe-card-link">
                  EXPLORE THIS SPACE <ArrowRight size={14} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="suggest-country-panel">
        <span className="eyebrow">THE WORLD IS BIGGER THAN THIS</span>
        <h2>Want to bring another country to Beyond?</h2>
        <p>
          Add a country space and let its people fill it with stories,
          traditions, recommendations and discoveries.
        </p>

        <div className="suggest-country-form">
          <input
            value={newCountry}
            onChange={(e) => setNewCountry(e.target.value)}
            placeholder="Enter a country name..."
            aria-label="Country name"
          />
          <button className="soft-button" onClick={() => addCountry()}>
            Add a country <Plus size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export { Partnership };
export { GalleryPage };