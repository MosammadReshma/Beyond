import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useOutletContext,
} from "react-router-dom";
import {
  Home, Image, BookOpen, Lightbulb, CalendarDays,
  CircleHelp, Globe2, Users, UserRound, LogOut,
  Heart, Sparkles, PenLine, Film, Music, Palette,
  ArrowRight, Plus, Send, Bookmark, Flower2, Menu, X
} from "lucide-react";

import "./Interior.css";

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
  const location = useLocation();
  const profile = getSavedProfile(location.state);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (location.state?.profile) {
      sessionStorage.setItem(
        "beyondProfile",
        JSON.stringify(location.state.profile)
      );
    }
  }, [location.state]);

  const username = profile.pseudonym || "friend";

  return (
    <div className="interior">
      <aside className={`interior-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <span className="brand-flower">✿</span>
          <span>beyond</span>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={19} />
          </button>
        </div>

        <p className="sidebar-caption">YOUR LITTLE CORNER</p>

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
          <span>✧ a little reminder ✧</span>
          <p>You belong here, just as you are.</p>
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

          <span className="topbar-message">a space to simply be ✿</span>

          <div className="topbar-profile">
            <span>{username}</span>
            <div className="tiny-avatar">
              {profile.photo ? (
                <img src={profile.photo} alt="Profile" />
              ) : (
                <UserRound size={17} />
              )}
            </div>
          </div>
        </header>

        <div className="interior-content">
          <Outlet context={{ profile, username }} />
        </div>

        <footer className="interior-footer">
          made with care, for a little more belonging ♡
        </footer>
      </main>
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
  const { profile, username } = useOutletContext();
  const [posts] = useState(() => readLocal("beyondPosts", []));
  const [journalEntries] = useState(() =>
  readLocal("beyondJournal", []).filter(
    (entry) => entry.visibility === "public"
  )
);

  const firstName = username === "friend" ? "there" : username;

  const feed = [
    {
      type: "community",
      title: "A little hello from the community",
      text: "This is where recent community posts and shared conversations will appear.",
      icon: Users,
      time: "Community",
    },
    {
      type: "gallery",
      title: "Something beautiful was shared",
      text: "A preview of the latest creations from the Gallery will appear here.",
      icon: Image,
      time: "Gallery",
    },
    {
      type: "inspiration",
      title: "A thought worth sharing",
      text: "Discover recommendations, stories and creations from the Inspiration Board.",
      icon: Lightbulb,
      time: "Inspiration Board",
    },
    {
      type: "journal",
      title: "From Our Journal",
      text: "A glimpse of the latest shared reflections will appear here.",
      icon: BookOpen,
      time: "Journal",
    },
  ];

  return (
    <div className="page">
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

      <div className="commons-section-title">
        <div>
          <span className="eyebrow">A LITTLE BIT OF EVERYTHING</span>
          <h2>What's happening in Beyond?</h2>
        </div>
        <Sparkles size={23} />
      </div>

      <div className="feed-grid">
        {feed.map((item) => {
          const Icon = item.icon;
          return (
            <article className="feed-card" key={item.type}>
              <div className="feed-card-top">
                <span className={`feed-icon ${item.type}`}>
                  <Icon size={20} />
                </span>
                <span className="feed-time">{item.time}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link
                to={
                  item.type === "community" ? "/inspiration" :
                  item.type === "gallery" ? "/gallery" :
                  item.type === "journal" ? "/journal" : "/inspiration"
                }
                className="text-link"
              >
                Explore <ArrowRight size={15} />
              </Link>
            </article>
          );
        })}
      </div>

      <section className="commons-lower">
        <div className="soft-panel">
          <span className="eyebrow">TODAY'S LITTLE QUESTION</span>
          <h2>If you could recommend one thing to everyone, what would it be?</h2>
          <p>A book, a film, a song, a place or even a small life lesson.</p>
          <Link to="/questions" className="soft-button">
            Share your answer <ArrowRight size={16} />
          </Link>
        </div>

        <div className="soft-panel lavender-panel">
          <span className="eyebrow">FIND YOUR PEOPLE</span>
          <h2>There is a little community for every interest.</h2>
          <p>Read, write, discover, create and share things you love.</p>
          <Link to="/inspiration" className="soft-button">
            Visit Inspiration Board <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="simple-section">
          <h2>Recently shared in Inspiration Board</h2>
          {posts.slice(0, 3).map((post) => (
            <div className="mini-post" key={post.id}>
              <strong>{post.community}</strong>
              <p>{post.text}</p>
            </div>
          ))}
        </section>
      )}

      {journalEntries.length > 0 && (
        <section className="simple-section">
          <h2>Your latest journal entry</h2>
          <div className="mini-post">
            <p>{journalEntries[0].text}</p>
          </div>
        </section>
      )}
    </div>
  );
}

// GALLERY PLACEHOLDER — CONNECT THIS TO YOUR EXISTING GALLERY LATER

export function GalleryPage() {
  return (
    <div className="page">
      <PageHeading
        eyebrow="A WALL OF IMAGINATION"
        title="The Gallery"
        description="A place for all the things people create, capture and share."
      />
      <div className="soft-panel">
        <h2>Your existing Gallery belongs here ♡</h2>
        <p>
          This is only a temporary connection page. We have not replaced
          your existing Gallery design or content.
        </p>
      </div>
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
  const [selected, setSelected] = useState(null);
  const [posts, setPosts] = useState(() => readLocal("beyondPosts", []));
  const [text, setText] = useState("");

  const currentCommunity = communities.find((c) => c.name === selected);
  const CommunityIcon = currentCommunity?.icon;

  function addPost() {
    if (!text.trim() || !selected) return;

    const updated = [
      {
        id: Date.now(),
        community: selected,
        text: text.trim(),
        date: new Date().toLocaleDateString(),
      },
      ...posts,
    ];

    setPosts(updated);
    saveLocal("beyondPosts", updated);
    setText("");
  }

  return (
    <div className="page">
      <PageHeading
        eyebrow="FOLLOW YOUR CURIOSITY"
        title="The Inspiration Board"
        description="A collection of little worlds, built around the things we love."
      />

      {!selected ? (
        <>
          <div className="section-intro">
            <h2>Find a corner that feels like yours.</h2>
            <p>Choose a community to explore its recommendations, ideas and creations.</p>
          </div>

          <div className="community-grid">
            {communities.map((community) => {
              const Icon = community.icon;
              const count = posts.filter(
                (post) => post.community === community.name
              ).length;

              return (
                <button
                  className={`community-card ${community.color}`}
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

          <div className="soft-panel board-note">
            <Flower2 size={25} />
            <div>
              <h2>And this is only the beginning...</h2>
              <p>New communities can be added as members discover new interests.</p>
            </div>
          </div>
        </>
      ) : (
       <section className="community-detail">
  <button className="back-link" onClick={() => setSelected(null)}>
    ← All communities
  </button>

  <div className={`community-detail-banner ${currentCommunity.color}`}>
    <span className="community-detail-icon">
      {CommunityIcon && <CommunityIcon size={30} />}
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
      placeholder="Write something you'd like to share..."
    />

    <div className="composer-bottom">
      <span>Every little contribution adds something special. ✿</span>

      <button className="soft-button" onClick={addPost}>
        Share with community <Send size={16} />
      </button>
    </div>
  </div>

  <div className="community-posts-area">
    <span className="eyebrow">FROM THE COMMUNITY</span>
    <h3>Little things shared here</h3>

    {posts.filter((post) => post.community === selected).length === 0 ? (
      <div className="community-empty">
        <span>✿</span>
        <p>
          This corner is waiting for its first post.
          Perhaps yours could be the first?
        </p>
      </div>
    ) : (
      posts
        .filter((post) => post.community === selected)
        .map((post) => (
          <article className="community-post" key={post.id}>
            <span className="eyebrow">{post.date}</span>
            <p>{post.text}</p>
          </article>
        ))
    )}
  </div>
</section>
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
          We are two young people who believe that everyone deserves a place
          where they can express themselves, discover new interests and feel
          part of something.
        </p>

        <p>
          Beyond began with a simple thought: what if distance, circumstances
          or the limits of everyday life did not have to limit the connections
          we make, the things we create or the places we explore?
        </p>

        <p>
          We wanted to build more than a website. We wanted to create a
          welcoming little world where people can share their talents,
          exchange ideas, discover cultures and find moments of belonging.
        </p>

        <p>
          This space is still growing, and so are we. Every member, every
          shared idea and every little contribution helps make Beyond what
          we hope it can become.
        </p>

        <p className="founders-signoff">With care, <br />The two founders of Beyond ♡</p>
      </section>

      <p className="founders-edit-note">
        This is a temporary introduction. You can replace it with your own
        founder story whenever you're ready.
      </p>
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
          Beyond is a community built around creativity, interests,
          connection and belonging. It is a place where people can share
          what they love, discover what others love and feel welcome to
          be themselves.
        </p>
      </section>

      <div className="about-grid">
        <article className="about-card">
          <span>✧</span>
          <h2>Why we began</h2>
          <p>
            We wanted to create a space where people could stay connected
            to the world around them, share their interests and feel included,
            even when being part of everyday activities is not always easy.
          </p>
        </article>

        <article className="about-card">
          <span>♡</span>
          <h2>Our vision</h2>
          <p>
            A world where everyone can find a place to belong, express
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

export function AroundTheGlobe() {
  const starterCountries = [
    {
      country: "United Arab Emirates",
      code: "UAE",
      emoji: "🇦🇪",
      detail: "Our home. Discover Al Dhafra, Liwa Festival, Emirati traditions and the stories that make this place special.",
      founderSpace: true,
      featured: true,
    },
    {
      country: "India",
      code: "IND",
      emoji: "🇮🇳",
      detail: "A founder-created space for stories, celebrations, places, traditions and everyday life.",
      founderSpace: true,
      featured: false,
    },
    {
      country: "Bangladesh",
      code: "BGD",
      emoji: "🇧🇩",
      detail: "A founder-created space for culture, memories, traditions and discoveries.",
      founderSpace: true,
      featured: false,
    },
  ];

  const [countries, setCountries] = useState(() =>
    readLocal("beyondCountries", starterCountries)
  );

  const [selectedCountry, setSelectedCountry] = useState(null);
  const [newCountry, setNewCountry] = useState("");

  function addCountry() {
    const name = newCountry.trim();

    if (!name) return;

    const alreadyExists = countries.some(
      (place) => place.country.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) return;

    const updated = [
      ...countries,
      {
        country: name,
        code: "NEW",
        emoji: "🌍",
        detail: "A community-created country space. Its stories and discoveries will grow through member contributions.",
        founderSpace: false,
        featured: false,
      },
    ];

    setCountries(updated);
    saveLocal("beyondCountries", updated);
    setNewCountry("");
  }

  const selectedPlace = countries.find(
    (place) => place.country === selectedCountry
  );

  if (selectedPlace) {
    return (
      <div className="page country-page">
        <button
          className="back-link"
          onClick={() => setSelectedCountry(null)}
        >
          ← Back to the world map
        </button>

        <section className={`country-hero ${selectedPlace.featured ? "uae-country" : ""}`}>
          <span className="country-big-flag">{selectedPlace.emoji}</span>
          <span className="eyebrow">
            {selectedPlace.founderSpace
              ? "A FOUNDERS' COUNTRY SPACE"
              : "A COMMUNITY COUNTRY SPACE"}
          </span>
          <h1>{selectedPlace.country}</h1>
          <p>{selectedPlace.detail}</p>
        </section>

        {selectedPlace.featured ? (
          <section className="country-content-paper">
            <span className="eyebrow">OUR HOME, OUR STORIES</span>
            <h2>Welcome to the UAE ♡</h2>
            <p>
              This is where we will share what we know and love about
              the United Arab Emirates: its traditions, places, people,
              celebrations and memories.
            </p>

            <div className="country-topic-grid">
              <article>
                <span>🏜️</span>
                <h3>Al Dhafra & Liwa</h3>
                <p>Desert landscapes, Liwa Festival and the stories of the region.</p>
              </article>

              <article>
                <span>🌿</span>
                <h3>Traditions</h3>
                <p>Emirati customs, heritage, hospitality and everyday culture.</p>
              </article>

              <article>
                <span>📍</span>
                <h3>Places to discover</h3>
                <p>Places, experiences and special corners of the UAE.</p>
              </article>

              <article>
                <span>📖</span>
                <h3>Stories & memories</h3>
                <p>Little details and experiences that make the UAE feel like home.</p>
              </article>
            </div>
          </section>
        ) : (
          <section className="country-content-paper">
            <span className="eyebrow">A SPACE FOR SHARED DISCOVERY</span>
            <h2>Stories from {selectedPlace.country}</h2>
            <p>
              This space is ready to grow through the people who know
              this country. Members can contribute stories, traditions,
              recommendations, photographs and discoveries.
            </p>
            <div className="country-empty-note">
              <span>✿</span>
              <p>
                This country space is just beginning.
                Its community can help fill it with stories.
              </p>
            </div>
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

      <section className="world-map-section">
        <div className="world-map-heading">
          <div>
            <span className="eyebrow">YOUR PASSPORT TO THE WORLD</span>
            <h2>Where shall we go today?</h2>
            <p>Choose a country on the map to step into its little world.</p>
          </div>
          <span className="map-doodle">✧ 🌍 ✧</span>
        </div>

        <div className="illustrated-world-map">
          <svg
            className="world-map-art"
            viewBox="0 0 900 430"
            role="img"
            aria-label="Illustrated world map with clickable country markers"
          >
            <path
              d="M85 105 L130 60 L205 48 L255 80 L290 120 L265 155 L225 160 L210 205 L175 230 L150 195 L115 180 L95 145 Z"
              className="map-land map-americas"
            />
            <path
              d="M235 235 L270 250 L290 300 L275 360 L250 390 L230 345 L220 290 Z"
              className="map-land map-americas"
            />
            <path
              d="M390 95 L430 65 L485 75 L510 110 L490 145 L455 155 L440 190 L415 175 L395 135 Z"
              className="map-land map-europe"
            />
            <path
              d="M430 175 L480 165 L530 195 L545 255 L515 330 L480 350 L450 300 L425 245 Z"
              className="map-land map-africa"
            />
            <path
              d="M505 85 L575 55 L680 65 L755 110 L790 160 L750 190 L695 175 L665 205 L620 185 L585 155 L545 150 Z"
              className="map-land map-asia"
            />
            <path
              d="M690 245 L735 235 L775 260 L760 295 L720 310 L690 280 Z"
              className="map-land map-australia"
            />
            <path
              d="M330 70 L350 55 L365 65 L355 90 Z"
              className="map-land map-island"
            />
            <path
              d="M805 330 L820 320 L830 335 L815 345 Z"
              className="map-land map-island"
            />
          </svg>

          <button
            className="map-pin map-pin-uae"
            onClick={() => setSelectedCountry("United Arab Emirates")}
            aria-label="Explore United Arab Emirates"
          >
            <span>🇦🇪</span>
            <strong>UAE</strong>
            <small>Our home</small>
          </button>

          <button
            className="map-pin map-pin-india"
            onClick={() => setSelectedCountry("India")}
            aria-label="Explore India"
          >
            <span>🇮🇳</span>
            <strong>India</strong>
          </button>

          <button
            className="map-pin map-pin-bangladesh"
            onClick={() => setSelectedCountry("Bangladesh")}
            aria-label="Explore Bangladesh"
          >
            <span>🇧🇩</span>
            <strong>Bangladesh</strong>
          </button>
        </div>

        <div className="map-legend">
          <span><i className="legend-dot featured-dot" /> Founders' featured space</span>
          <span><i className="legend-dot community-dot" /> Community spaces</span>
        </div>
      </section>

      <section className="country-list-section">
        <div className="country-list-heading">
          <div>
            <span className="eyebrow">LITTLE WORLDS TO EXPLORE</span>
            <h2>Country spaces</h2>
          </div>
          <span className="country-count">{countries.length} spaces</span>
        </div>

        <div className="place-grid">
          {countries.map((place) => (
            <button
              className={`place-card country-card ${place.featured ? "featured-country-card" : ""}`}
              key={place.country}
              onClick={() => setSelectedCountry(place.country)}
            >
              <span className="place-emoji">{place.emoji}</span>

              {place.featured && (
                <span className="featured-country-label">OUR HOME ✧</span>
              )}

              <h3>{place.country}</h3>
              <p>{place.detail}</p>
              <span className="place-coming">
                EXPLORE SPACE <ArrowRight size={14} />
              </span>
            </button>
          ))}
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

          <button className="soft-button" onClick={addCountry}>
            Add a country <Plus size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
