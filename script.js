
/* ==========================================
   BEYOND — MAIN JAVASCRIPT
   Frontend prototype using localStorage

   IMPORTANT:
   This is NOT real authentication or a secure
   multi-user database. Connect Supabase before
   using this for real community members.
========================================== */


/* ==========================================
   01. CONFIGURATION
========================================== */

const STORAGE_KEYS = {
    member: "beyondMember",
    members: "beyondMembers",
    posts: "beyondPosts",
    journal: "beyondJournal",
    letters: "beyondLetters",
    ripple: "beyondRipple",
    memories: "beyondMemories",
    smallWins: "beyondSmallWins",
    recommendations: "beyondRecommendations",
    events: "beyondEvents",
    announcements: "beyondAnnouncements",
    question: "beyondWeeklyQuestion",
    theme: "beyondTheme"
};

const spaces = [
    {
        id: "commons",
        name: "The Commons",
        description: "A place for everyday conversations, thoughts and little moments.",
        icon: "☕",
        category: "Community"
    },
    {
        id: "gallery",
        name: "Unseen Gallery",
        description: "Share creativity, photography, art and things that inspire you.",
        icon: "✧",
        category: "Creativity"
    },
    {
        id: "unfiltered",
        name: "Unfiltered",
        description: "A space for honest thoughts, without the pressure to have everything figured out.",
        icon: "♡",
        category: "Expression"
    },
    {
        id: "letters",
        name: "Letters to Keep",
        description: "Words for yourself, someone else or a moment worth remembering.",
        icon: "✉",
        category: "Writing"
    },
    {
        id: "little-circles",
        name: "Little Circles",
        description: "Find people who share your interests and experiences.",
        icon: "◌",
        category: "Connection"
    },
    {
        id: "ripple",
        name: "Ripple Wall",
        description: "Leave a little encouragement for someone passing by.",
        icon: "〰",
        category: "Encouragement"
    },
    {
        id: "calendar",
        name: "Community Calendar",
        description: "Discover online gatherings, workshops and activities.",
        icon: "▦",
        category: "Activities"
    },
    {
        id: "globe",
        name: "Around the Globe",
        description: "Explore cultures, places, traditions and experiences around the world.",
        icon: "◎",
        category: "Discovery"
    }
];

let currentMember = getItem(STORAGE_KEYS.member, null);
let currentSpace = "commons";
let currentFilter = "all";
let authMode = "signup";


/* ==========================================
   02. STORAGE HELPERS
========================================== */

function getData(key) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : [];
    } catch (error) {
        console.error("Could not read stored data:", key, error);
        return [];
    }
}

function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Could not save data:", key, error);
        alert("Your browser could not save this. Check available storage.");
        return false;
    }
}

function getItem(key, fallback = null) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Could not save item:", key, error);
        return false;
    }
}

function createId() {
    if (window.crypto && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function getDate() {
    return new Date().toISOString();
}

function formatDate(dateString) {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Recently";
    }

    return date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

function getMemberId() {
    return currentMember ? currentMember.id : null;
}

function getMemberName() {
    return currentMember?.name || "Community member";
}

function isOwner() {
    // DEMO CHECK ONLY.
    // This is NOT secure authorization.
    // Supabase must enforce owner permissions on the server.
    return currentMember?.role === "owner";
}

function requireMember() {
    if (!currentMember) {
        openAuth("signup");
        return false;
    }

    return true;
}

function showMessage(elementId, message) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}


/* ==========================================
   03. NAVIGATION
========================================== */

function showPage(pageName) {
    if (!pageName) return;

    if (pageName !== "home" && pageName !== "about" && !requireMember()) {
        return;
    }

    if (pageName === "owners" && !isOwner()) {
        alert("The Owners' Desk is restricted to authorized owners.");
        return;
    }

    const targetPage = document.getElementById(`${pageName}-page`);

    if (!targetPage) {
        console.warn("Page not found:", pageName);
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    document.querySelectorAll("[data-page]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    closeMobileMenu();

    if (pageName === "dashboard") {
        renderDashboard();
    }

    if (pageName === "journal") {
        renderJournal();
    }

    if (pageName === "letters") {
        renderLetters();
    }

    if (pageName === "ripple") {
        renderRipple();
    }

    if (pageName === "memories") {
        renderMemories();
    }

    if (pageName === "small-wins") {
        renderSmallWins();
    }

    if (pageName === "recommendations") {
        renderRecommendations();
    }

    if (pageName === "calendar") {
        renderEvents();
    }

    if (pageName === "profile") {
        renderProfile();
    }

    if (pageName === "owners") {
        renderOwnersDesk();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.addEventListener("click", event => {
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        event.preventDefault();
        showPage(pageButton.dataset.page);
    }

    const joinButton = event.target.closest('[data-action="join"]');

    if (joinButton) {
        openAuth("signup");
    }
});


/* ==========================================
   04. MEMBER INTERFACE
========================================== */

function updateMemberInterface() {
    const publicNav = document.getElementById("public-nav");
    const memberNav = document.getElementById("member-nav");
    const publicActions = document.getElementById("public-actions");
    const memberActions = document.getElementById("member-actions");
    const ownersLink = document.getElementById("owners-nav-link");

    const loggedIn = Boolean(currentMember);

    publicNav?.classList.toggle("hidden", loggedIn);
    memberNav?.classList.toggle("hidden", !loggedIn);

    publicActions?.classList.toggle("hidden", loggedIn);
    memberActions?.classList.toggle("hidden", !loggedIn);

    ownersLink?.classList.toggle(
        "hidden",
        !loggedIn || !isOwner()
    );

    if (loggedIn) {
        const memberName = document.getElementById("member-name");

        if (memberName) {
            memberName.textContent = getMemberName();
        }
    }
}


/* ==========================================
   05. COMMUNITY SPACES
========================================== */

function createSpaceCard(space) {
    return `
        <button class="space-card"
            type="button"
            data-space="${escapeHTML(space.id)}">

            <span class="space-icon">${escapeHTML(space.icon)}</span>

            <p class="eyebrow">${escapeHTML(space.category)}</p>

            <h3>${escapeHTML(space.name)}</h3>

            <p>${escapeHTML(space.description)}</p>

            <span class="space-arrow">Explore space →</span>

        </button>
    `;
}

function renderSpaceCards() {
    const containers = [
        "home-spaces-grid",
        "all-spaces-grid",
        "dashboard-spaces-grid"
    ];

    containers.forEach(containerId => {
        const container = document.getElementById(containerId);

        if (!container) return;

        container.innerHTML = spaces
            .map(createSpaceCard)
            .join("");
    });
}

document.addEventListener("click", event => {
    const card = event.target.closest("[data-space]");

    if (!card) return;

    openSpace(card.dataset.space);
});

function openSpace(spaceId) {
    if (!requireMember()) return;

    const space = spaces.find(item => item.id === spaceId);

    if (!space) return;

    currentSpace = spaceId;

    const title = document.getElementById("space-title");
    const description = document.getElementById("space-description");
    const eyebrow = document.getElementById("space-eyebrow");
    const postInput = document.getElementById("space-post-content");

    if (title) {
        title.textContent = space.name + ".";
    }

    if (description) {
        description.textContent = space.description;
    }

    if (eyebrow) {
        eyebrow.textContent = space.category.toUpperCase();
    }

    if (postInput) {
        postInput.value = "";
    }

    showPage("space");
    renderSpacePosts();
}

function renderSpacePosts() {
    const container = document.getElementById("space-posts");

    if (!container) return;

    const posts = getData(STORAGE_KEYS.posts)
        .filter(post => post.space === currentSpace)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (posts.length === 0) {
        container.innerHTML = `
            <p class="empty-message">
                Nothing here just yet. You can start the conversation.
            </p>
        `;
        return;
    }

    container.innerHTML = posts.map(post => `
        <article class="post-card">

            <div class="post-meta">
                <strong>${escapeHTML(post.author)}</strong>
                <span>${formatDate(post.date)}</span>
            </div>

            <p>${escapeHTML(post.content)}</p>

            ${post.authorId === getMemberId() ? `
                <button class="delete-button"
                    data-delete-post="${escapeHTML(post.id)}">
                    Delete
                </button>
            ` : ""}

        </article>
    `).join("");
}

document.getElementById("space-post-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const input = document.getElementById("space-post-content");
    const content = input.value.trim();

    if (!content) return;

    const posts = getData(STORAGE_KEYS.posts);

    posts.push({
        id: createId(),
        authorId: getMemberId(),
        author: getMemberName(),
        content,
        space: currentSpace,
        category: "moments",
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.posts, posts)) {
        input.value = "";
        renderSpacePosts();
    }
});


/* ==========================================
   06. COMMUNITY FEED
========================================== */

function renderFeed() {
    const container = document.getElementById("community-feed");

    if (!container) return;

    let posts = getData(STORAGE_KEYS.posts);

    if (currentFilter !== "all") {
        posts = posts.filter(post => post.category === currentFilter);
    }

    const sort = document.getElementById("feed-sort")?.value || "newest";

    posts.sort((a, b) => {
        const difference = new Date(b.date) - new Date(a.date);
        return sort === "oldest" ? -difference : difference;
    });

    if (posts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-symbol">✧</span>
                <h3>A little space for something new.</h3>
                <p>
                    No posts in this section yet. Be among the first
                    to share something with the community.
                </p>
            </div>
        `;
        return;
    }

    container.innerHTML = posts.map(post => `
        <article class="post-card">

            <div class="post-meta">
                <strong>${escapeHTML(post.author)}</strong>
                <span>${formatDate(post.date)}</span>
            </div>

            <p>${escapeHTML(post.content)}</p>

            ${post.authorId === getMemberId() ? `
                <button class="delete-button"
                    data-delete-post="${escapeHTML(post.id)}">
                    Delete
                </button>
            ` : ""}

        </article>
    `).join("");
}

document.getElementById("post-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const input = document.getElementById("post-content");
    const content = input.value.trim();

    if (!content) return;

    const posts = getData(STORAGE_KEYS.posts);

    posts.push({
        id: createId(),
        authorId: getMemberId(),
        author: getMemberName(),
        content,
        space: "commons",
        category: "moments",
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.posts, posts)) {
        input.value = "";
        renderFeed();
        updateDashboard();
    }
});

document.addEventListener("click", event => {
    const deleteButton = event.target.closest("[data-delete-post]");

    if (!deleteButton) return;

    const postId = deleteButton.dataset.deletePost;

    const posts = getData(STORAGE_KEYS.posts);
    const post = posts.find(item => item.id === postId);

    if (!post || post.authorId !== getMemberId()) {
        return;
    }

    if (!confirm("Delete this post?")) return;

    const updatedPosts = posts.filter(item => item.id !== postId);

    if (saveData(STORAGE_KEYS.posts, updatedPosts)) {
        renderFeed();
        renderSpacePosts();
        updateDashboard();
    }
});

document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        document.querySelectorAll("[data-filter]").forEach(filterButton => {
            filterButton.classList.toggle(
                "active",
                filterButton === button
            );
        });

        renderFeed();
    });
});

document.getElementById("feed-sort")?.addEventListener("change", renderFeed);


/* ==========================================
   07. AUTHENTICATION — DEMO ONLY
========================================== */

function openAuth(mode) {
    authMode = mode;

    const modal = document.getElementById("auth-modal");
    const title = document.getElementById("modal-title");
    const description = document.getElementById("modal-description");
    const submit = document.getElementById("auth-submit");
    const nameField = document.getElementById("signup-name-field");
    const switchText = document.getElementById("auth-switch-text");
    const switchButton = document.getElementById("auth-switch-button");
    const password = document.getElementById("auth-password");

    if (!modal) return;

    const isSignup = mode === "signup";

    title.textContent = isSignup ? "Come on in." : "Welcome back.";
    description.textContent = isSignup
        ? "Let's make a little space for you."
        : "Sign in to return to your community.";

    submit.textContent = isSignup ? "Join BEYOND" : "Sign in";

    nameField?.classList.toggle("hidden", !isSignup);

    switchText.textContent = isSignup
        ? "Already part of BEYOND?"
        : "New to BEYOND?";

    switchButton.textContent = isSignup ? "Sign in" : "Join us";

    if (password) {
        password.value = "";
    }

    showMessage("auth-message", "");

    modal.classList.remove("hidden");
}

function closeAuth() {
    document.getElementById("auth-modal")?.classList.add("hidden");
}

document.getElementById("join-button")?.addEventListener("click", () => {
    openAuth("signup");
});

document.getElementById("login-button")?.addEventListener("click", () => {
    openAuth("login");
});

document.getElementById("modal-close")?.addEventListener("click", closeAuth);

document.getElementById("auth-switch-button")?.addEventListener("click", () => {
    openAuth(authMode === "signup" ? "login" : "signup");
});

document.getElementById("auth-modal")?.addEventListener("click", event => {
    if (event.target.id === "auth-modal") {
        closeAuth();
    }
});

document.getElementById("auth-form")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("auth-name").value.trim();
    const email = document.getElementById("auth-email").value.trim().toLowerCase();
    const password = document.getElementById("auth-password").value;

    if (password.length < 8) {
        showMessage("auth-message", "Your password must be at least 8 characters.");
        return;
    }

    const members = getData(STORAGE_KEYS.members);

    if (authMode === "signup") {
        if (!name) {
            showMessage("auth-message", "Please enter your name.");
            return;
        }

        const existingMember = members.find(member => member.email === email);

        if (existingMember) {
            showMessage("auth-message", "An account with this email already exists. Please sign in.");
            return;
        }

        const newMember = {
            id: createId(),
            name,
            email,
            bio: "",
            role: "member",
            joined: getDate()
        };

        members.push(newMember);

        if (!saveData(STORAGE_KEYS.members, members)) return;

        currentMember = newMember;
        saveItem(STORAGE_KEYS.member, currentMember);

    } else {
        const existingMember = members.find(member => member.email === email);

        if (!existingMember) {
            showMessage("auth-message", "No demo account found with that email. Please join first.");
            return;
        }

        // Demo only: no password is verified.
        // Never use this as real authentication.
        currentMember = existingMember;
        saveItem(STORAGE_KEYS.member, currentMember);
    }

    closeAuth();
    updateMemberInterface();
    renderDashboard();
    showPage("dashboard");
});

document.getElementById("logout-button")?.addEventListener("click", () => {
    if (!confirm("Are you sure you want to sign out?")) return;

    currentMember = null;
    localStorage.removeItem(STORAGE_KEYS.member);

    updateMemberInterface();
    showPage("home");
});


/* ==========================================
   08. DASHBOARD
========================================== */

function renderDashboard() {
    updateMemberInterface();
    updateDashboard();
    renderFeed();
    renderAnnouncements();
    renderDashboardEvents();
}

function updateDashboard() {
    if (!currentMember) return;

    const nameElement = document.getElementById("member-name");

    if (nameElement) {
        nameElement.textContent = getMemberName();
    }

    const posts = getData(STORAGE_KEYS.posts);
    const myPosts = posts.filter(post => post.authorId === getMemberId());

    const question = getItem(STORAGE_KEYS.question, "");

    const questionDisplay = document.getElementById("weekly-question-display");

    if (questionDisplay) {
        questionDisplay.textContent = question || "A new question will appear here soon.";
    }

    const announcements = getData(STORAGE_KEYS.announcements);

    const announcementCount = document.getElementById("announcement-count");

    if (announcementCount) {
        announcementCount.textContent =
            `${announcements.length} ${announcements.length === 1 ? "update" : "updates"}`;
    }

    // The local demo does not display private journal
    // or memory counts on the dashboard.
    return myPosts;
}


/* ==========================================
   09. JOURNAL
========================================== */

document.getElementById("journal-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const input = document.getElementById("journal-content");
    const content = input.value.trim();

    if (!content) return;

    const entries = getData(STORAGE_KEYS.journal);

    entries.push({
        id: createId(),
        memberId: getMemberId(),
        content,
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.journal, entries)) {
        input.value = "";
        renderJournal();
    }
});

function renderJournal() {
    const container = document.getElementById("journal-list");

    if (!container || !currentMember) return;

    const entries = getData(STORAGE_KEYS.journal)
        .filter(entry => entry.memberId === getMemberId())
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (entries.length === 0) {
        container.innerHTML = `<p class="empty-message">Your journal is waiting for its first entry.</p>`;
        return;
    }

    container.innerHTML = entries.map(entry => `
        <article class="post-card">

            <div class="post-meta">
                <span>${formatDate(entry.date)}</span>
            </div>

            <p>${escapeHTML(entry.content)}</p>

            <button class="delete-button"
                data-delete-journal="${escapeHTML(entry.id)}">
                Delete entry
            </button>

        </article>
    `).join("");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-journal]");

    if (!button) return;

    const entries = getData(STORAGE_KEYS.journal);
    const updated = entries.filter(entry =>
        !(entry.id === button.dataset.deleteJournal &&
          entry.memberId === getMemberId())
    );

    if (saveData(STORAGE_KEYS.journal, updated)) {
        renderJournal();
    }
});


/* ==========================================
   10. LETTERS TO KEEP
========================================== */

document.getElementById("letter-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const title = document.getElementById("letter-title").value.trim();
    const content = document.getElementById("letter-content").value.trim();

    if (!title || !content) return;

    const letters = getData(STORAGE_KEYS.letters);

    letters.push({
        id: createId(),
        memberId: getMemberId(),
        title,
        content,
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.letters, letters)) {
        event.target.reset();
        renderLetters();
    }
});

function renderLetters() {
    const container = document.getElementById("letters-list");

    if (!container || !currentMember) return;

    const letters = getData(STORAGE_KEYS.letters)
        .filter(letter => letter.memberId === getMemberId())
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (letters.length === 0) {
        container.innerHTML = `<p class="empty-message">Your letters will find a home here.</p>`;
        return;
    }

    container.innerHTML = letters.map(letter => `
        <article class="post-card">

            <div class="post-meta">
                <strong>${escapeHTML(letter.title)}</strong>
                <span>${formatDate(letter.date)}</span>
            </div>

            <p>${escapeHTML(letter.content)}</p>

            <button class="delete-button"
                data-delete-letter="${escapeHTML(letter.id)}">
                Delete letter
            </button>

        </article>
    `).join("");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-letter]");

    if (!button) return;

    const letters = getData(STORAGE_KEYS.letters);

    const updated = letters.filter(letter =>
        !(letter.id === button.dataset.deleteLetter &&
          letter.memberId === getMemberId())
    );

    if (saveData(STORAGE_KEYS.letters, updated)) {
        renderLetters();
    }
});


/* ==========================================
   11. RIPPLE WALL
========================================== */

document.getElementById("ripple-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const input = document.getElementById("ripple-content");
    const content = input.value.trim();

    if (!content) return;

    const notes = getData(STORAGE_KEYS.ripple);

    notes.push({
        id: createId(),
        memberId: getMemberId(),
        author: getMemberName(),
        content,
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.ripple, notes)) {
        input.value = "";
        renderRipple();
    }
});

function renderRipple() {
    const container = document.getElementById("ripple-list");

    if (!container) return;

    const notes = getData(STORAGE_KEYS.ripple)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (notes.length === 0) {
        container.innerHTML = `<p class="empty-message">No ripples yet. Leave the first little note.</p>`;
        return;
    }

    container.innerHTML = notes.map(note => `
        <article class="ripple-card">

            <p>${escapeHTML(note.content)}</p>

            <div class="post-meta">
                <span>— ${escapeHTML(note.author)}</span>
                <span>${formatDate(note.date)}</span>
            </div>

            ${note.memberId === getMemberId() ? `
                <button class="delete-button"
                    data-delete-ripple="${escapeHTML(note.id)}">
                    Delete
                </button>
            ` : ""}

        </article>
    `).join("");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-ripple]");

    if (!button) return;

    const notes = getData(STORAGE_KEYS.ripple);

    const updated = notes.filter(note =>
        !(note.id === button.dataset.deleteRipple &&
          note.memberId === getMemberId())
    );

    if (saveData(STORAGE_KEYS.ripple, updated)) {
        renderRipple();
    }
});


/* ==========================================
   12. MEMORY MUSEUM
========================================== */

document.getElementById("memory-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const title = document.getElementById("memory-title").value.trim();
    const content = document.getElementById("memory-content").value.trim();

    if (!title) return;

    const memories = getData(STORAGE_KEYS.memories);

    memories.push({
        id: createId(),
        memberId: getMemberId(),
        title,
        content,
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.memories, memories)) {
        event.target.reset();
        renderMemories();
    }
});

function renderMemories() {
    const container = document.getElementById("memories-list");

    if (!container || !currentMember) return;

    const memories = getData(STORAGE_KEYS.memories)
        .filter(memory => memory.memberId === getMemberId())
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (memories.length === 0) {
        container.innerHTML = `<p class="empty-message">Your memory museum is waiting for its first memory.</p>`;
        return;
    }

    container.innerHTML = memories.map(memory => `
        <article class="memory-card">

            <h3>${escapeHTML(memory.title)}</h3>

            <p>${escapeHTML(memory.content)}</p>

            <span class="muted">${formatDate(memory.date)}</span>

            <button class="delete-button"
                data-delete-memory="${escapeHTML(memory.id)}">
                Delete
            </button>

        </article>
    `).join("");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-memory]");

    if (!button) return;

    const memories = getData(STORAGE_KEYS.memories);

    const updated = memories.filter(memory =>
        !(memory.id === button.dataset.deleteMemory &&
          memory.memberId === getMemberId())
    );

    if (saveData(STORAGE_KEYS.memories, updated)) {
        renderMemories();
    }
});


/* ==========================================
   13. SMALL WINS
========================================== */

document.getElementById("small-win-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const input = document.getElementById("small-win-content");
    const content = input.value.trim();

    if (!content) return;

    const wins = getData(STORAGE_KEYS.smallWins);

    wins.push({
        id: createId(),
        memberId: getMemberId(),
        author: getMemberName(),
        content,
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.smallWins, wins)) {
        input.value = "";
        renderSmallWins();
    }
});

function renderSmallWins() {
    const container = document.getElementById("small-wins-list");

    if (!container) return;

    const wins = getData(STORAGE_KEYS.smallWins)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (wins.length === 0) {
        container.innerHTML = `<p class="empty-message">Every little win deserves a place. Share one when you're ready.</p>`;
        return;
    }

    container.innerHTML = wins.map(win => `
        <article class="post-card">

            <div class="post-meta">
                <strong>${escapeHTML(win.author)}</strong>
                <span>${formatDate(win.date)}</span>
            </div>

            <p>${escapeHTML(win.content)}</p>

            ${win.memberId === getMemberId() ? `
                <button class="delete-button"
                    data-delete-win="${escapeHTML(win.id)}">
                    Delete
                </button>
            ` : ""}

        </article>
    `).join("");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-win]");

    if (!button) return;

    const wins = getData(STORAGE_KEYS.smallWins);

    const updated = wins.filter(win =>
        !(win.id === button.dataset.deleteWin &&
          win.memberId === getMemberId())
    );

    if (saveData(STORAGE_KEYS.smallWins, updated)) {
        renderSmallWins();
    }
});


/* ==========================================
   14. RECOMMENDATIONS
========================================== */

document.getElementById("recommendation-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!requireMember()) return;

    const title = document.getElementById("recommendation-title").value.trim();
    const category = document.getElementById("recommendation-category").value;
    const description = document.getElementById("recommendation-description").value.trim();

    if (!title || !category) return;

    const recommendations = getData(STORAGE_KEYS.recommendations);

    recommendations.push({
        id: createId(),
        memberId: getMemberId(),
        author: getMemberName(),
        title,
        category,
        description,
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.recommendations, recommendations)) {
        event.target.reset();
        renderRecommendations();
    }
});

function renderRecommendations() {
    const container = document.getElementById("recommendations-list");

    if (!container) return;

    const recommendations = getData(STORAGE_KEYS.recommendations)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    if (recommendations.length === 0) {
        container.innerHTML = `<p class="empty-message">No recommendations yet. Share something you love.</p>`;
        return;
    }

    container.innerHTML = recommendations.map(item => `
        <article class="post-card">

            <div class="post-meta">
                <span>${escapeHTML(item.category)}</span>
                <span>${formatDate(item.date)}</span>
            </div>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

            <p class="muted">Shared by ${escapeHTML(item.author)}</p>

            ${item.memberId === getMemberId() ? `
                <button class="delete-button"
                    data-delete-recommendation="${escapeHTML(item.id)}">
                    Delete
                </button>
            ` : ""}

        </article>
    `).join("");
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-recommendation]");

    if (!button) return;

    const recommendations = getData(STORAGE_KEYS.recommendations);

    const updated = recommendations.filter(item =>
        !(item.id === button.dataset.deleteRecommendation &&
          item.memberId === getMemberId())
    );

    if (saveData(STORAGE_KEYS.recommendations, updated)) {
        renderRecommendations();
    }
});


/* ==========================================
   15. COMMUNITY CALENDAR
========================================== */

function renderEvents() {
    const container = document.getElementById("events-list");

    if (!container) return;

    const events = getData(STORAGE_KEYS.events)
        .filter(item => item.date >= new Date().toISOString().slice(0, 10))
        .sort((a, b) => a.date.localeCompare(b.date));

    if (events.length === 0) {
        container.innerHTML = `<p class="empty-message">No upcoming events just yet. Check back soon.</p>`;
        return;
    }

    container.innerHTML = events.map(item => `
        <article class="post-card">

            <p class="eyebrow">${formatDate(item.date)}</p>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

            ${item.location ? `
                <p class="muted">${escapeHTML(item.location)}</p>
            ` : ""}

        </article>
    `).join("");
}

function renderDashboardEvents() {
    const container = document.getElementById("dashboard-events");

    if (!container) return;

    const events = getData(STORAGE_KEYS.events)
        .filter(item => item.date >= new Date().toISOString().slice(0, 10))
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 3);

    if (events.length === 0) {
        container.innerHTML = `<p class="empty-message">No upcoming events have been added yet.</p>`;
        return;
    }

    container.innerHTML = events.map(item => `
        <article class="post-card">

            <p class="eyebrow">${formatDate(item.date)}</p>

            <h3>${escapeHTML(item.title)}</h3>

            <p>${escapeHTML(item.description)}</p>

        </article>
    `).join("");
}


/* ==========================================
   16. ANNOUNCEMENTS
========================================== */

function renderAnnouncements() {
    const dashboardContainer = document.getElementById("dashboard-announcements");
    const ownerContainer = document.getElementById("owner-announcements-list");

    const announcements = getData(STORAGE_KEYS.announcements)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    const announcementHTML = announcements.length
        ? announcements.map(item => `
            <article class="post-card">

                <div class="post-meta">
                    <span>${formatDate(item.date)}</span>
                </div>

                <h3>${escapeHTML(item.title)}</h3>

                <p>${escapeHTML(item.content)}</p>

                ${isOwner() && ownerContainer ? `
                    <button class="delete-button"
                        data-delete-announcement="${escapeHTML(item.id)}">
                        Delete announcement
                    </button>
                ` : ""}

            </article>
        `).join("")
        : `<p class="empty-message">No announcements yet.</p>`;

    if (dashboardContainer) {
        dashboardContainer.innerHTML = announcementHTML;
    }

    if (ownerContainer) {
        ownerContainer.innerHTML = announcementHTML;
    }
}

document.getElementById("announcement-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!isOwner()) {
        alert("Only authorized owners can publish announcements.");
        return;
    }

    const title = document.getElementById("announcement-title").value.trim();
    const content = document.getElementById("announcement-content").value.trim();

    if (!title || !content) return;

    const announcements = getData(STORAGE_KEYS.announcements);

    announcements.push({
        id: createId(),
        title,
        content,
        authorId: getMemberId(),
        date: getDate()
    });

    if (saveData(STORAGE_KEYS.announcements, announcements)) {
        event.target.reset();
        renderAnnouncements();
        updateDashboard();
    }
});

document.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-announcement]");

    if (!button || !isOwner()) return;

    if (!confirm("Delete this announcement?")) return;

    const announcements = getData(STORAGE_KEYS.announcements);

    const updated = announcements.filter(item =>
        item.id !== button.dataset.deleteAnnouncement
    );

    if (saveData(STORAGE_KEYS.announcements, updated)) {
        renderAnnouncements();
        updateDashboard();
    }
});


/* ==========================================
   17. QUESTION OF THE WEEK
========================================== */

document.getElementById("question-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!isOwner()) {
        alert("Only authorized owners can publish the weekly question.");
        return;
    }

    const question = document.getElementById("weekly-question").value.trim();

    if (!question) return;

    if (saveItem(STORAGE_KEYS.question, question)) {
        event.target.reset();
        updateDashboard();
        alert("Question updated.");
    }
});


/* ==========================================
   18. OWNERS' DESK
========================================== */

document.getElementById("event-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!isOwner()) {
        alert("Only authorized owners can create events.");
        return;
    }

    const title = document.getElementById("event-title").value.trim();
    const date = document.getElementById("event-date").value;
    const description = document.getElementById("event-description").value.trim();
    const location = document.getElementById("event-location").value.trim();

    if (!title || !date) return;

    const events = getData(STORAGE_KEYS.events);

    events.push({
        id: createId(),
        title,
        date,
        description,
        location,
        authorId: getMemberId()
    });

    if (saveData(STORAGE_KEYS.events, events)) {
        event.target.reset();
        renderEvents();
        renderDashboardEvents();
        renderOwnersDesk();
    }
});

function renderOwnersDesk() {
    if (!isOwner()) return;

    const members = getData(STORAGE_KEYS.members);
    const posts = getData(STORAGE_KEYS.posts);
    const events = getData(STORAGE_KEYS.events)
        .filter(item => item.date >= new Date().toISOString().slice(0, 10));

    const memberCount = document.getElementById("owner-member-count");
    const postCount = document.getElementById("owner-post-count");
    const eventCount = document.getElementById("owner-event-count");

    if (memberCount) memberCount.textContent = members.length;
    if (postCount) postCount.textContent = posts.length;
    if (eventCount) eventCount.textContent = events.length;

    renderAnnouncements();

    const moderationContainer = document.getElementById("moderation-posts");

    if (moderationContainer) {
        moderationContainer.innerHTML = posts.length
            ? posts.map(post => `
                <article class="post-card">

                    <div class="post-meta">
                        <strong>${escapeHTML(post.author)}</strong>
                        <span>${formatDate(post.date)}</span>
                    </div>

                    <p>${escapeHTML(post.content)}</p>

                    <button class="delete-button"
                        data-moderate-post="${escapeHTML(post.id)}">
                        Remove post
                    </button>

                </article>
            `).join("")
            : `<p class="empty-message">No community posts to review.</p>`;
    }

    const ownersList = document.getElementById("owners-list");

    if (ownersList) {
        const owners = members.filter(member => member.role === "owner");

        ownersList.innerHTML = owners.length
            ? owners.map(owner => `
                <p>${escapeHTML(owner.name)} — ${escapeHTML(owner.email)}</p>
            `).join("")
            : `<p class="muted">No owner accounts are configured.</p>`;
    }
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-moderate-post]");

    if (!button || !isOwner()) return;

    if (!confirm("Remove this community post?")) return;

    const posts = getData(STORAGE_KEYS.posts);

    const updated = posts.filter(post =>
        post.id !== button.dataset.moderatePost
    );

    if (saveData(STORAGE_KEYS.posts, updated)) {
        renderOwnersDesk();
        renderFeed();
        renderSpacePosts();
    }
});

// Owner promotion is intentionally not implemented here.
// It must be performed securely through a trusted backend.
document.getElementById("owner-promotion-form")?.addEventListener("submit", event => {
    event.preventDefault();

    alert(
        "Owner permissions must be assigned through the secure backend. " +
        "This form is a placeholder until Supabase is connected."
    );
});


/* ==========================================
   19. MEMBER PROFILE
========================================== */

function renderProfile() {
    if (!currentMember) return;

    const nameInput = document.getElementById("profile-name");
    const bioInput = document.getElementById("profile-bio");
    const emailDisplay = document.getElementById("profile-email");
    const roleDisplay = document.getElementById("profile-role");

    if (nameInput) nameInput.value = currentMember.name || "";
    if (bioInput) bioInput.value = currentMember.bio || "";

    if (emailDisplay) {
        emailDisplay.textContent = currentMember.email || "";
    }

    if (roleDisplay) {
        roleDisplay.textContent = "Account type: " +
            (currentMember.role === "owner" ? "Owner (demo)" : "Community member");
    }
}

document.getElementById("profile-form")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!currentMember) return;

    const name = document.getElementById("profile-name").value.trim();
    const bio = document.getElementById("profile-bio").value.trim();

    if (!name) {
        alert("Please enter a display name.");
        return;
    }

    currentMember.name = name;
    currentMember.bio = bio;

    saveItem(STORAGE_KEYS.member, currentMember);

    const members = getData(STORAGE_KEYS.members);

    const updatedMembers = members.map(member =>
        member.id === currentMember.id
            ? { ...member, name, bio }
            : member
    );

    if (saveData(STORAGE_KEYS.members, updatedMembers)) {
        updateMemberInterface();
        alert("Your profile has been updated.");
    }
});


/* ==========================================
   20. DARK MODE
========================================== */

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");

    const button = document.getElementById("theme-toggle");

    if (button) {
        button.textContent = theme === "dark" ? "☀" : "☾";
    }
}

const savedTheme = getItem(STORAGE_KEYS.theme, "light");

applyTheme(savedTheme);

document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    saveItem(STORAGE_KEYS.theme, newTheme);
    applyTheme(newTheme);
});


/* ==========================================
   21. MOBILE NAVIGATION
========================================== */

const menuButton = document.getElementById("menu-button");
const publicNavigation = document.getElementById("public-nav");
const memberNavigation = document.getElementById("member-nav");

menuButton?.addEventListener("click", () => {
    const activeNavigation = currentMember
        ? memberNavigation
        : publicNavigation;

    activeNavigation?.classList.toggle("open");
});

function closeMobileMenu() {
    publicNavigation?.classList.remove("open");
    memberNavigation?.classList.remove("open");
}


/* ==========================================
   22. INITIALIZATION
========================================== */

function initializeBeyond() {
    renderSpaceCards();
    updateMemberInterface();

    if (currentMember) {
        showPage("dashboard");
    } else {
        showPage("home");
    }
}

initializeBeyond();
