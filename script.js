/* Beyond — front-end demo.
   Data is stored in this browser only. This is not secure authentication or cloud sync.
   To enable the Owners' Desk in this demo, replace OWNER_EMAIL with your email.
*/
(() => {
  "use strict";

  const OWNER_EMAIL = "owner@beyond.community";
  const KEY = {
    member: "beyondMember", profile: "beyondProfile", theme: "beyondTheme",
    conversations: "beyondConversations", posts: "beyondSpacePosts",
    ripple: "beyondRipple", wins: "beyondWins", memories: "beyondMemories",
    recommendations: "beyondRecommendations", globe: "beyondGlobeContributions",
    countries: "beyondCountrySuggestions", events: "beyondEvents",
    announcements: "beyondAnnouncements", quotes: "beyondQuotes",
    question: "beyondWeeklyQuestion", journal: "beyondJournal", letters: "beyondLetters"
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const read = id => $(`#${id}`)?.value?.trim() || "";
  const get = (key, fallback = []) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  };
  const put = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const member = () => get(KEY.member, null);
  const profile = () => get(KEY.profile, null);
  const name = () => profile()?.name || member()?.name || "Community member";
  const owner = () => (member()?.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
  const initials = value => (value || "?").trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  const show = (element, visible) => element?.classList.toggle("hidden", !visible);
  const text = (tag, className, value) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value ?? "";
    return element;
  };
  const dateText = value => {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
  };
  const saveItem = (key, item) => {
    const items = get(key, []);
    items.unshift({ id: `${Date.now()}-${Math.random()}`, createdAt: new Date().toISOString(), ...item });
    put(key, items);
    return items;
  };
  const empty = (container, message) => {
    if (container) container.replaceChildren(text("p", "empty-state", message));
  };
  const renderCards = (container, items, message, fields) => {
    if (!container) return;
    container.replaceChildren();
    if (!items.length) return empty(container, message);
    items.forEach(item => {
      const card = text("article", "content-card", "");
      if (fields.title && item[fields.title]) card.append(text("h3", "content-card-title", item[fields.title]));
      if (fields.body && item[fields.body]) card.append(text("p", "content-card-text", item[fields.body]));
      const meta = [fields.author && item[fields.author], fields.category && item[fields.category], fields.date && dateText(item[fields.date])].filter(Boolean).join(" · ");
      if (meta) card.append(text("p", "content-card-meta", meta));
      container.append(card);
    });
  };
  const requireMember = () => {
    if (member()) return true;
    openAuth();
    return false;
  };

  function setPage(page) {
    const target = $(`#${page}-page`);
    if (!target) return;
    if (page === "owners" && !owner()) {
      openAuth();
      page = "home";
    }
    $$(".page").forEach(section => section.classList.toggle("active", section.id === `${page}-page`));
    closeNavigation();
    if (page === "home") {
      show($("#visitor-home"), !member());
      show($("#member-home-content"), !!member());
      renderHome();
    }
    if (page === "profile") renderProfilePage();
    if (page === "globe") {
      initMap();
      window.setTimeout(() => map?.invalidateSize(), 100);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openAuth() {
    show($("#auth-modal"), true);
  }

  function closeNavigation() {
    show($("#navigation-overlay"), false);
    document.body.classList.remove("menu-open");
    $("#menu-button")?.setAttribute("aria-expanded", "false");
    $("#navigation-overlay")?.setAttribute("aria-hidden", "true");
  }

  function updateMemberUI() {
    const signedIn = !!member();
    $$(".member-nav-link").forEach(element => show(element, signedIn));
    $$(".owner-nav-link").forEach(element => show(element, owner()));
    show($("#navigation-member"), signedIn);
    show($("#navigation-visitor"), !signedIn);
    if ($("#navigation-member-name")) $("#navigation-member-name").textContent = name();
    if ($("#home-member-name")) $("#home-member-name").textContent = name();
    if ($("#home-member-bio")) $("#home-member-bio").textContent = profile()?.bio || "Welcome to your space.";
    if ($("#home-profile-initial")) $("#home-profile-initial").textContent = initials(name());
    const picture = profile()?.picture || "";
    if ($("#home-profile-picture")) {
      $("#home-profile-picture").src = picture;
      show($("#home-profile-picture"), !!picture);
    }
    show($("#home-profile-initial"), !picture);
    const interests = $("#home-member-interests");
    if (interests) {
      interests.replaceChildren();
      (profile()?.interests || []).forEach(value => interests.append(text("span", "interest-chip", value)));
    }
    renderHome();
  }

  const spaces = [
    ["stories", "Stories & experiences", "Share what life has taught you."],
    ["creativity", "Creative corner", "Art, writing, music, and making things."],
    ["everyday", "Everyday life", "Small moments, routines, and everyday wins."],
    ["support", "Support & understanding", "A gentle place to ask for support."],
    ["interests", "Interests & discovery", "Explore hobbies and learn something new."]
  ];
  let activeSpace = "stories";

  function renderSpaces() {
    ["#all-spaces-grid", "#home-spaces-grid", "#member-home-spaces"].forEach(selector => {
      const container = $(selector);
      if (!container) return;
      container.replaceChildren();
      spaces.forEach(([id, title, description]) => {
        const button = text("button", "space-card", "");
        button.type = "button";
        button.append(text("h3", "", title), text("p", "", description));
        button.addEventListener("click", () => openSpace(id));
        container.append(button);
      });
    });
  }

  function openSpace(id) {
    const space = spaces.find(item => item[0] === id) || spaces[0];
    activeSpace = space[0];
    if ($("#space-title")) $("#space-title").textContent = space[1];
    if ($("#space-description")) $("#space-description").textContent = space[2];
    renderSpacePosts();
    setPage("space");
  }

  function renderSpacePosts() {
    renderCards($("#space-posts"), get(KEY.posts, []).filter(item => item.space === activeSpace),
      "No posts here yet. You can start the conversation.",
      { body: "content", author: "author", date: "createdAt" });
  }

  function renderProfilePage() {
    const data = profile() || {};
    const display = data.name || name();
    if ($("#profile-page-name")) $("#profile-page-name").textContent = display;
    if ($("#profile-page-bio")) $("#profile-page-bio").textContent = data.bio || "";
    if ($("#profile-page-initial")) $("#profile-page-initial").textContent = initials(display);
    if ($("#profile-page-picture")) {
      $("#profile-page-picture").src = data.picture || "";
      show($("#profile-page-picture"), !!data.picture);
    }
    show($("#profile-page-initial"), !data.picture);
    const interests = $("#profile-page-interests");
    if (interests) {
      interests.replaceChildren();
      (data.interests || []).forEach(value => interests.append(text("span", "interest-chip", value)));
    }
  }

  function renderHome() {
    const announcements = get(KEY.announcements, []);
    const events = get(KEY.events, []);
    const conversations = get(KEY.conversations, []);
    renderCards($("#home-announcements"), announcements.slice(0, 3), "No announcements yet.",
      { title: "title", body: "text", date: "createdAt" });
    renderCards($("#home-upcoming-events"), events.slice(0, 3), "No upcoming events yet.",
      { title: "title", body: "description", date: "date" });
    renderCards($("#home-recent-conversations"), conversations.slice(0, 3), "Start a conversation with the community.",
      { title: "title", body: "content", author: "author", date: "createdAt" });
    if ($("#home-weekly-question")) $("#home-weekly-question").textContent = get(KEY.question, "What is one small thing that helped you this week?");
    const latestQuote = get(KEY.quotes, [])[0];
    if ($("#home-community-quote")) {
      $("#home-community-quote").textContent = latestQuote
        ? `“${latestQuote.content}”${latestQuote.credit ? ` — ${latestQuote.credit}` : ""}`
        : "A little kindness can make a big difference.";
    }
    renderSpaces();
  }

  function renderSimpleLists() {
    renderCards($("#conversation-list"), get(KEY.conversations, []), "No conversations yet.",
      { title: "title", body: "content", author: "author", date: "createdAt" });
    renderCards($("#ripple-list"), get(KEY.ripple, []), "No ripples yet. Share a kind thought or moment.",
      { body: "content", author: "author", date: "createdAt" });
    renderCards($("#wins-list"), get(KEY.wins, []), "Your community wins will appear here.",
      { body: "content", author: "author", date: "createdAt" });
    renderCards($("#memories-list"), get(KEY.memories, []), "No memories shared yet.",
      { title: "title", body: "content", author: "author", date: "createdAt" });
    renderCards($("#events-list"), get(KEY.events, []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date))),
      "No events have been added yet.", { title: "title", body: "description", date: "date" });
          const email = member()?.email;
    renderCards($("#journal-list"), get(KEY.journal, []).filter(item => item.email === email),
      "Your private journal entries will appear here.", { body: "content", date: "createdAt" });
    renderCards($("#letters-list"), get(KEY.letters, []).filter(item => item.email === email),
      "Your letters will appear here.", { title: "title", body: "content", date: "createdAt" });
    renderRecommendations();
    renderGlobeContributions(selectedCountry);
    renderOwnerDesk();
  }

  function renderRecommendations() {
    const all = get(KEY.recommendations, []);
    const filter = $(".filter-button.active")?.dataset.filter || "All";
    const mine = $("#my-recommendations-list") && !$("#my-recommendations-list").classList.contains("hidden");
    const filtered = all.filter(item => (filter === "All" || item.type === filter) && (!mine || item.email === member()?.email));
    const container = mine ? $("#my-recommendations-list") : $("#recommendations-list");
    renderCards(container, filtered, "No recommendations to show.",
      { title: "title", body: "note", author: "author", category: "type", date: "createdAt" });
    if (!mine && $("#my-recommendations-list")) $("#my-recommendations-list").replaceChildren();
  }

  function renderGlobeContributions(country = "") {
    const contributions = get(KEY.globe, []).filter(item => !country || item.country === country);
    renderCards($("#globe-contributions"), contributions,
      country ? `No stories from ${country} yet. Be the first to share one.` : "No contributions yet.",
      { title: "title", body: "content", author: "author", category: "category", date: "createdAt" });
    if ($("#globe-contributions-heading")) {
      $("#globe-contributions-heading").textContent = country ? `Stories from ${country}` : "Community contributions";
    }
  }

  function renderCountryOptions() {
    const select = $("#globe-country");
    if (select) {
      const current = select.value || "United Arab Emirates";
      const names = ["United Arab Emirates", ...get(KEY.countries, []).map(item => item.name)]
        .filter((value, index, array) => value && array.indexOf(value) === index);
      select.replaceChildren();
      names.forEach(country => {
        const option = text("option", "", country);
        option.value = country;
        select.append(option);
      });
      select.value = names.includes(current) ? current : "United Arab Emirates";
    }
    renderCards($("#other-countries-grid"), get(KEY.countries, []), "No community-suggested places yet.",
      { title: "name", body: "intro", author: "author" });
  }

  function renderOwnerDesk() {
    const announcements = get(KEY.announcements, []);
    const events = get(KEY.events, []);
    const quotes = get(KEY.quotes, []);
    if ($("#owner-announcement-count")) $("#owner-announcement-count").textContent = announcements.length;
    if ($("#owner-event-count")) $("#owner-event-count").textContent = events.length;
    if ($("#owner-quote-count")) $("#owner-quote-count").textContent = quotes.length;
    renderCards($("#announcements-list"), announcements, "No announcements yet.", { title: "title", body: "text", date: "createdAt" });
    renderCards($("#owner-events-list"), events, "No events yet.", { title: "title", body: "description", date: "date" });
    if ($("#question-display")) $("#question-display").textContent = get(KEY.question, "No weekly question set.");
  }

  function bindForm(id, callback) {
    $(`#${id}`)?.addEventListener("submit", event => {
      event.preventDefault();
      callback(event.currentTarget);
    });
  }

  function bindForms() {
    bindForm("auth-form", form => {
      const displayName = read("auth-name");
      const email = read("auth-email").toLowerCase();
      if (!displayName || !email) return;
      put(KEY.member, { name: displayName, email });
      form.reset();
      show($("#auth-modal"), false);
      updateMemberUI();
      if (!profile()) openProfileModal();
      else setPage("home");
    });

    bindForm("profile-form", form => {
      if (!requireMember()) return;
      const displayName = read("profile-name");
      if (!displayName) return;
      const old = profile() || {};
      const picture = $("#profile-preview-picture")?.dataset.newPicture ?? old.picture ?? "";
      const interests = $$('[name="interests"]:checked').map(input => input.value);
      put(KEY.profile, { name: displayName, bio: read("profile-bio"), interests, picture });
      put(KEY.member, { ...member(), name: displayName });
      if ($("#profile-preview-picture")) delete $("#profile-preview-picture").dataset.newPicture;
      form.reset();
      show($("#profile-modal"), false);
      updateMemberUI();
      renderProfilePage();
      setPage("home");
    });

    bindForm("conversation-form", form => {
      if (!requireMember()) return;
      const title = read("conversation-title"), content = read("conversation-content");
      if (!title || !content) return;
      saveItem(KEY.conversations, { title, content, author: name(), email: member().email });
      form.reset(); show($("#conversation-create-panel"), false); renderSimpleLists(); renderHome();
    });
    bindForm("post-form", form => {
      if (!requireMember()) return;
      const content = read("post-content");
      if (!content) return;
      saveItem(KEY.posts, { space: activeSpace, content, author: name() });
      form.reset(); renderSpacePosts();
    });
    bindForm("ripple-form", form => {
      if (!requireMember()) return;
      const content = read("ripple-content");
      if (!content) return;
      saveItem(KEY.ripple, { content, author: name() }); form.reset(); renderSimpleLists();
    });
    bindForm("win-form", form => {
      if (!requireMember()) return;
      const content = read("win-content");
      if (!content) return;
      saveItem(KEY.wins, { content, author: name() }); form.reset(); renderSimpleLists();
    });
    bindForm("memory-form", form => {
      if (!requireMember()) return;
      const content = read("memory-content"), title = read("memory-title");
      if (!content) return;
      saveItem(KEY.memories, { title, content, author: name() }); form.reset(); renderSimpleLists();
    });
    bindForm("recommendation-form", form => {
      if (!requireMember()) return;
      const title = read("recommendation-title"), note = read("recommendation-note");
      if (!title) return;
      saveItem(KEY.recommendations, { title, note, type: read("recommendation-type"), author: name(), email: member().email });
      form.reset(); show($("#recommendation-modal"), false); renderRecommendations();
    });
    bindForm("globe-form", form => {
      if (!requireMember()) return;
      const country = read("globe-country"), title = read("globe-title"), content = read("globe-content");
      if (!country || !title || !content) return;
      saveItem(KEY.globe, { country, category: read("globe-category"), title, content, author: name() });
      form.reset(); renderGlobeContributions(selectedCountry || country);
    });
    bindForm("country-form", form => {
      if (!requireMember()) return;
      const countryName = read("new-country-name"), intro = read("new-country-intro");
      if (!countryName || !intro) return;
      saveItem(KEY.countries, { name: countryName, intro, author: name() });
      form.reset(); renderCountryOptions(); show($("#country-create-panel"), false);
    });
    bindForm("journal-form", form => {
      if (!requireMember()) return;
      const content = read("journal-content");
      if (!content) return;
      saveItem(KEY.journal, { content, email: member().email }); form.reset(); renderSimpleLists();
    });
    bindForm("letter-form", form => {
      if (!requireMember()) return;
      const title = read("letter-title"), content = read("letter-content");
      if (!title || !content) return;
      saveItem(KEY.letters, { title, content, email: member().email }); form.reset(); renderSimpleLists();
    });

    bindForm("quote-form", form => {
      if (!owner()) return;
      const content = read("quote-content");
      if (!content) return;
      saveItem(KEY.quotes, { content, credit: read("quote-credit") });
      form.reset(); renderOwnerDesk(); renderHome();
    });
    bindForm("announcement-form", form => {
      if (!owner()) return;
      const content = read("announcement-content");
      if (!content) return;
      saveItem(KEY.announcements, { title: "Announcement", text: content });
      form.reset(); renderOwnerDesk(); renderHome();
    });
    bindForm("question-form", form => {
      if (!owner()) return;
      const question = read("weekly-question");
      if (!question) return;
      put(KEY.question, question); form.reset(); renderOwnerDesk(); renderHome();
    });
    bindForm("event-form", form => {
      if (!owner()) return;
      const title = read("event-title"), date = read("event-date");
      if (!title || !date) return;
      saveItem(KEY.events, { title, date, description: read("event-description") });
      form.reset(); renderOwnerDesk(); renderSimpleLists(); renderHome();
    });
  }

  function openProfileModal() {
    if (!requireMember()) return;
    const data = profile() || {};
    if ($("#profile-modal-title")) $("#profile-modal-title").textContent = data.name ? "Edit your profile" : "Create your profile";
    if ($("#profile-name")) $("#profile-name").value = data.name || member()?.name || "";
    if ($("#profile-bio")) $("#profile-bio").value = data.bio || "";
    $$('[name="interests"]').forEach(input => input.checked = (data.interests || []).includes(input.value));
    if ($("#profile-preview-picture")) {
      $("#profile-preview-picture").src = data.picture || "";
      show($("#profile-preview-picture"), !!data.picture);
      delete $("#profile-preview-picture").dataset.newPicture;
    }
    if ($("#profile-preview-initial")) $("#profile-preview-initial").textContent = initials(data.name || name());
    show($("#profile-preview-initial"), !data.picture);
    show($("#profile-modal"), true);
  }

  function setupPictureInput() {
    $("#profile-picture-input")?.addEventListener("change", event => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
        alert("Choose an image file smaller than 2 MB.");
        event.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const image = $("#profile-preview-picture");
        if (!image) return;
        image.src = String(reader.result);
        image.dataset.newPicture = String(reader.result);
        show(image, true);
        show($("#profile-preview-initial"), false);
      };
      reader.readAsDataURL(file);
    });
    $("#remove-profile-picture")?.addEventListener("click", () => {
      const image = $("#profile-preview-picture");
      if (image) {
        image.src = "";
        image.dataset.newPicture = "";
        show(image, false);
      }
      show($("#profile-preview-initial"), true);
      if ($("#profile-picture-input")) $("#profile-picture-input").value = "";
    });
  }
    let map = null;
  let selectedCountry = "";
  function selectCountry(country, feature) {
    selectedCountry = country;
    if ($("#selected-country-name")) $("#selected-country-name").textContent = country;
    if ($("#selected-country-label")) $("#selected-country-label").textContent = "COUNTRY";
    if ($("#selected-country-intro")) $("#selected-country-intro").textContent =
      country === "United Arab Emirates" ? "Explore stories, culture, and community contributions from the UAE." : `Explore community contributions connected to ${country}.`;
    const count = get(KEY.globe, []).filter(item => item.country === country).length;
    if ($("#selected-country-contribution-count")) $("#selected-country-contribution-count").textContent = String(count);
    show($("#country-detail-empty"), false);
    show($("#country-detail-content"), true);
    if ($("#globe-country")) $("#globe-country").value = country;
    renderGlobeContributions(country);
  }

  function initMap() {
    const element = $("#world-map");
    if (!element || map || !window.L) return;
    map = L.map(element).setView([20, 0], 2);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 7
    }).addTo(map);
    if ($("#map-loading")) $("#map-loading").textContent = "Loading the map…";
    fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson")
      .then(response => {
        if (!response.ok) throw new Error("Map data failed to load");
        return response.json();
      })
      .then(data => {
        L.geoJSON(data, {
          style: feature => {
            const props = feature.properties || {};
            const country = props.ADMIN || props.name || props.NAME || "";
            const isUAE = country === "United Arab Emirates";
            return { color: "#5d7788", weight: 0.7, fillColor: isUAE ? "#78e8ff" : "#193747", fillOpacity: isUAE ? 0.75 : 0.45 };
          },
          onEachFeature: (feature, layer) => {
            const props = feature.properties || {};
            const country = props.ADMIN || props.name || props.NAME || "Unknown country";
            layer.bindTooltip(country);
            layer.on("click", () => selectCountry(country, feature));
          }
        }).addTo(map);
        if ($("#map-loading")) $("#map-loading").textContent = "";
      })
      .catch(() => {
        if ($("#map-loading")) $("#map-loading").textContent = "Map data could not load. Check your internet connection and refresh.";
      });
  }

  function setupNavigation() {
    $("#menu-button")?.addEventListener("click", () => {
      show($("#navigation-overlay"), true);
      document.body.classList.add("menu-open");
      $("#menu-button")?.setAttribute("aria-expanded", "true");
      $("#navigation-overlay")?.setAttribute("aria-hidden", "false");
    });
    $("#navigation-close")?.addEventListener("click", closeNavigation);
    $("#navigation-overlay")?.addEventListener("click", event => {
      if (event.target === $("#navigation-overlay")) closeNavigation();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeNavigation();
        show($("#auth-modal"), false);
        show($("#profile-modal"), false);
        show($("#recommendation-modal"), false);
      }
    });
    $$("[data-page]").forEach(button => button.addEventListener("click", event => {
      event.preventDefault();
      setPage(button.dataset.page);
    }));
    $$('[data-action="join"]').forEach(button => button.addEventListener("click", openAuth));
    $$("[data-close-panel]").forEach(button => button.addEventListener("click", () => {
      const id = button.dataset.closePanel;
      show($(`#${id}`), false);
    }));
    $("#navigation-signout")?.addEventListener("click", signOut);
    $("#profile-signout-button")?.addEventListener("click", signOut);
    $("#theme-toggle")?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      put(KEY.theme, next);
    });
  }

  function signOut() {
    localStorage.removeItem(KEY.member);
    updateMemberUI();
    setPage("home");
  }

  function setupButtons() {
    $("#modal-close")?.addEventListener("click", () => show($("#auth-modal"), false));
    $("#profile-modal-close")?.addEventListener("click", () => show($("#profile-modal"), false));
    $("#recommendation-modal-close")?.addEventListener("click", () => show($("#recommendation-modal"), false));
    $("#edit-profile-button")?.addEventListener("click", openProfileModal);
    $("#conversation-create-button")?.addEventListener("click", () => {
      if (requireMember()) show($("#conversation-create-panel"), true);
    });
    $("#recommendation-create-button")?.addEventListener("click", () => {
      if (requireMember()) show($("#recommendation-modal"), true);
    });
    $("#my-recommendations-button")?.addEventListener("click", () => {
      show($("#my-recommendations-list"), true);
      renderRecommendations();
    });
    $$(".filter-button[data-filter]").forEach(button => button.addEventListener("click", () => {
      $$(".filter-button").forEach(item => item.classList.toggle("active", item === button));
      renderRecommendations();
    }));
    $("#globe-create-button")?.addEventListener("click", () => {
      if (requireMember()) show($("#globe-create-panel"), true);
    });
    $("#add-country-button")?.addEventListener("click", () => {
      if (requireMember()) show($("#country-create-panel"), true);
    });
    $("#explore-country-button")?.addEventListener("click", () => {
      if (selectedCountry) renderGlobeContributions(selectedCountry);
    });
    $("#owners-plus")?.addEventListener("click", () => {
      if (!owner()) return;
      const menu = $("#owners-create-menu");
      show(menu, menu?.classList.contains("hidden"));
    });
    $$("[data-owner-create]").forEach(button => button.addEventListener("click", () => {
      if (!owner()) return;
      show($(`#owner-${button.dataset.ownerCreate}-editor`), true);
      show($("#owners-create-menu"), false);
    }));
  }

  function init() {
    document.documentElement.dataset.theme = get(KEY.theme, "dark");
    setupNavigation();
    setupButtons();
    setupPictureInput();
    bindForms();
    renderSpaces();
    renderCountryOptions();
    updateMemberUI();
    renderSimpleLists();
    if (member() && !profile()) openProfileModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();