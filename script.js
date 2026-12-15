
/* ==========================================
   BEYOND — MAIN JAVASCRIPT
   Frontend demonstration version
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ----------------------------------------
    // 1. STORAGE
    // ----------------------------------------

    const STORAGE_KEY = "beyondCommunity";

    function loadData() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
        } catch {
            return {};
        }
    }

    let data = loadData();

    function saveData() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function initialiseData() {
        data.user ??= null;
        data.posts ??= {};
        data.journals ??= [];
        data.letters ??= [];
        data.memories ??= [];
        data.ripples ??= [];
        data.events ??= [];
        data.announcements ??= [];
        data.question ??= "";
    }

    initialiseData();

    // Safely display text written by members.
    function escapeHTML(value = "") {
        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function getDate() {
        return new Date().toLocaleDateString(undefined, {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    function createId() {
        return Date.now().toString(36) +
            Math.random().toString(36).slice(2);
    }

    // ----------------------------------------
    // 2. COMMUNITY SPACES
    // ----------------------------------------

    const spaces = [
        {
            id: "commons",
            icon: "♡",
            name: "The Commons",
            description: "A place for conversations, thoughts and everyday moments."
        },
        {
            id: "creative",
            icon: "✧",
            name: "Creative Corner",
            description: "Share your art, writing, photography and creative ideas."
        },
        {
            id: "around",
            icon: "🌍",
            name: "Around the Globe",
            description: "Explore cultures, traditions and stories from around the world."
        },
        {
            id: "small-wins",
            icon: "✦",
            name: "Small Wins",
            description: "Celebrate the little things that deserve recognition."
        },
        {
            id: "recommendations",
            icon: "☁",
            name: "Recommendations",
            description: "Share books, films, music and things worth discovering."
        },
        {
            id: "support",
            icon: "♡",
            name: "A Listening Space",
            description: "A gentle space to share and feel heard without pressure."
        }
    ];

    let activeSpace = "commons";

    function createSpaceCard(space) {
        return `
            <article class="space-card"
                data-space="${escapeHTML(space.id)}"
                tabindex="0"
                role="button"
                aria-label="Open ${escapeHTML(space.name)}">

                <span class="space-icon">${space.icon}</span>
                <h3>${escapeHTML(space.name)}</h3>
                <p>${escapeHTML(space.description)}</p>
                <span class="text-button">Enter space →</span>
            </article>
        `;
    }

    function renderSpaces() {
        const homeGrid = document.getElementById("home-spaces-grid");
        const allGrid = document.getElementById("all-spaces-grid");
        const dashboardGrid = document.getElementById("dashboard-spaces-grid");

        if (homeGrid) {
            homeGrid.innerHTML = spaces.slice(0, 3)
                .map(createSpaceCard).join("");
        }

        if (allGrid) {
            allGrid.innerHTML = spaces
                .map(createSpaceCard).join("");
        }

        if (dashboardGrid) {
            dashboardGrid.innerHTML = spaces
                .map(createSpaceCard).join("");
        }
    }

    // ----------------------------------------
    // 3. PAGE NAVIGATION
    // ----------------------------------------

    const pageNames = [
        "home",
        "spaces",
        "about",
        "dashboard",
        "space",
        "journal",
        "letters",
        "memories",
        "ripple",
        "calendar",
        "owners"
    ];

    function showPage(pageName) {
        const target = document.getElementById(pageName + "-page");

        if (!target) return;

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        target.classList.add("active");

        document.querySelectorAll(".nav-link").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.page === pageName
            );
        });

        closeMenu();

        if (pageName === "dashboard") {
            updateDashboard();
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

            const pageName = pageButton.dataset.page;

            if (pageNames.includes(pageName)) {
                if (
                    ["dashboard", "journal", "letters",
                    "memories", "ripple", "calendar",
                    "owners"].includes(pageName) && !data.user
                ) {
                    openModal("join");
                    return;
                }

                showPage(pageName);
            }
        }

        const joinButton = event.target.closest('[data-action="join"]');

        if (joinButton) {
            if (data.user) {
                showPage("dashboard");
            } else {
                openModal("join");
            }
        }

        const spaceCard = event.target.closest("[data-space]");

        if (spaceCard) {
            openSpace(spaceCard.dataset.space);
        }
    });

    document.addEventListener("keydown", event => {
        if (
            (event.key === "Enter" || event.key === " ") &&
            event.target.matches(".space-card")
        ) {
            event.preventDefault();
            openSpace(event.target.dataset.space);
        }
    });

    // ----------------------------------------
    // 4. MOBILE MENU
    // ----------------------------------------

    const menuButton = document.getElementById("menu-button");
    const navigation = document.querySelector(".main-nav");

    function closeMenu() {
        navigation?.classList.remove("open");
    }

    menuButton?.addEventListener("click", () => {
        navigation?.classList.toggle("open");
    });

    // ----------------------------------------
    // 5. DARK / LIGHT THEME
    // ----------------------------------------

    const themeButton = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        document.body.classList.toggle("dark-theme", theme === "dark");

        if (themeButton) {
            themeButton.textContent = theme === "dark" ? "☀" : "☾";
        }

        localStorage.setItem("beyondTheme", theme);
    }

    applyTheme(localStorage.getItem("beyondTheme") || "light");

    themeButton?.addEventListener("click", () => {
        const dark = document.body.classList.contains("dark-theme");
        applyTheme(dark ? "light" : "dark");
    });

    // ----------------------------------------
    // 6. SIGN IN / JOIN MODAL
    // ----------------------------------------

    const modal = document.getElementById("auth-modal");
    const authForm = document.getElementById("auth-form");

    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const authSubmit = document.getElementById("auth-submit");

    const authName = document.getElementById("auth-name");
    const authEmail = document.getElementById("auth-email");

    let authMode = "join";

    function openModal(mode) {
        authMode = mode;

        if (mode === "signin") {
            modalTitle.textContent = "Welcome back.";
            modalDescription.textContent = "Let's get you back to your space.";
            authSubmit.textContent = "Sign in";
        } else {
            modalTitle.textContent = "Come on in.";
            modalDescription.textContent = "Let's make a little space for you.";
            authSubmit.textContent = "Join Beyond";
        }

        authName.value = "";
        authEmail.value = "";

        modal?.classList.remove("hidden");
    }

    function closeModal() {
        modal?.classList.add("hidden");
    }

    document.getElementById("join-button")
        ?.addEventListener("click", () => openModal("join"));

    document.getElementById("login-button")
        ?.addEventListener("click", () => openModal("signin"));

    document.getElementById("modal-close")
        ?.addEventListener("click", closeModal);

    modal?.addEventListener("click", event => {
        if (event.target === modal) closeModal();
    });

    authForm?.addEventListener("submit", event => {
        event.preventDefault();

        const name = authName.value.trim();
        const email = authEmail.value.trim().toLowerCase();

        if (!name || !email) return;

        if (authMode === "signin") {
            if (
                !data.user ||
                data.user.email !== email
            ) {
                alert("No matching demo profile was found on this browser. Join Beyond first.");
                return;
            }
        } else {
            data.user = {
                name,
                email,
                joined: getDate()
            };
        }

        saveData();
        closeModal();

        updateHeader();
        updateDashboard();
        showPage("dashboard");
    });

    // ----------------------------------------
    // 7. HEADER AND MEMBER PROFILE
    // ----------------------------------------

    function updateHeader() {
        const loginButton = document.getElementById("login-button");
        const joinButton = document.getElementById("join-button");

        if (data.user) {
            if (loginButton) loginButton.style.display = "none";
            if (joinButton) {
                joinButton.textContent = "My space";
                joinButton.onclick = () => showPage("dashboard");
            }
        } else {
            if (loginButton) loginButton.style.display = "";
            if (joinButton) {
                joinButton.textContent = "Join us";
                joinButton.onclick = () => openModal("join");
            }
        }
    }

    // ----------------------------------------
    // 8. LOG OUT
    // ----------------------------------------

    document.getElementById("logout-button")
        ?.addEventListener("click", () => {
            if (!confirm("Would you like to sign out?")) return;

            data.user = null;
            saveData();

            updateHeader();
            showPage("home");
        });

    // ----------------------------------------
    // 9. OPEN A COMMUNITY SPACE
    // ----------------------------------------

    function openSpace(spaceId) {
        const space = spaces.find(item => item.id === spaceId);

        if (!space) return;

        if (!data.user) {
            openModal("join");
            return;
        }

        activeSpace = spaceId;

        document.getElementById("space-eyebrow").textContent =
            "BEYOND COMMUNITY";

        document.getElementById("space-title").innerHTML =
            `${escapeHTML(space.name)}<span>.</span>`;

        document.getElementById("space-description").textContent =
            space.description;

        document.getElementById("post-content").value = "";

        renderSpacePosts();
        showPage("space");
    }

    // ----------------------------------------
    // 10. COMMUNITY POSTS
    // ----------------------------------------

    const postForm = document.getElementById("post-form");

    postForm?.addEventListener("submit", event => {
        event.preventDefault();

        if (!data.user) return;

        const content = document.getElementById("post-content")
            .value.trim();

        if (!content) return;

        data.posts[activeSpace] ??= [];

        data.posts[activeSpace].unshift({
            id: createId(),
            author: data.user.name,
            content,
            date: getDate(),
            email: data.user.email
        });

        saveData();

        document.getElementById("post-content").value = "";

        renderSpacePosts();
        updateDashboard();
    });

    function renderSpacePosts() {
        const container = document.getElementById("space-posts");
        if (!container) return;

        const posts = data.posts[activeSpace] || [];

        if (!posts.length) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>It's quiet here for now.</h3>
                    <p>Be the first to share something.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = posts.map(post => `
            <article class="post-card">
                <div class="post-header">
                    <strong>${escapeHTML(post.author)}</strong>
                    <span class="muted">${escapeHTML(post.date)}</span>
                </div>

                <p>${escapeHTML(post.content).replace(/\n/g, "<br>")}</p>

                ${post.email === data.user?.email ? `
                    <button class="text-button delete-button"
                        data-delete-post="${escapeHTML(post.id)}">
                        Delete your post
                    </button>
                ` : ""}
            </article>
        `).join("");
    }

    document.getElementById("space-posts")
        ?.addEventListener("click", event => {
            const button = event.target.closest("[data-delete-post]");
            if (!button) return;

            const posts = data.posts[activeSpace] || [];

            data.posts[activeSpace] = posts.filter(post =>
                post.id !== button.dataset.deletePost ||
                post.email !== data.user?.email
            );

            saveData();
            renderSpacePosts();
            updateDashboard();
        });

    // ----------------------------------------
    // 11. JOURNAL
    // ----------------------------------------

    document.getElementById("journal-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            const content = document.getElementById("journal-content")
                .value.trim();

            if (!content) return;

            data.journals.unshift({
                id: createId(),
                content,
                date: getDate(),
                email: data.user.email
            });

            saveData();

            document.getElementById("journal-content").value = "";

            renderJournals();
            updateDashboard();
        });

    function renderJournals() {
        const container = document.getElementById("journal-list");
        if (!container) return;

        container.innerHTML = data.journals.map(entry => `
            <article class="post-card">
                <span class="muted">${escapeHTML(entry.date)}</span>
                <p>${escapeHTML(entry.content).replace(/\n/g, "<br>")}</p>
                <button class="text-button"
                    data-delete-journal="${escapeHTML(entry.id)}">
                    Delete entry
                </button>
            </article>
        `).join("") || `<p class="muted">Your journal is waiting for its first entry.</p>`;
    }

    document.getElementById("journal-list")
        ?.addEventListener("click", event => {
            const button = event.target.closest("[data-delete-journal]");
            if (!button) return;

            data.journals = data.journals.filter(entry =>
                entry.id !== button.dataset.deleteJournal
            );

            saveData();
            renderJournals();
            updateDashboard();
        });

    // ----------------------------------------
    // 12. LETTERS TO KEEP
    // ----------------------------------------

    document.getElementById("letter-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            const title = document.getElementById("letter-title")
                .value.trim();

            const content = document.getElementById("letter-content")
                .value.trim();

            if (!title || !content) return;

            data.letters.unshift({
                id: createId(),
                title,
                content,
                date: getDate()
            });

            saveData();

            event.target.reset();

            renderLetters();
            updateDashboard();
        });

    function renderLetters() {
        const container = document.getElementById("letters-list");
        if (!container) return;

        container.innerHTML = data.letters.map(letter => `
            <article class="post-card">
                <h3>${escapeHTML(letter.title)}</h3>
                <span class="muted">${escapeHTML(letter.date)}</span>
                <p>${escapeHTML(letter.content).replace(/\n/g, "<br>")}</p>
                <button class="text-button"
                    data-delete-letter="${escapeHTML(letter.id)}">
                    Delete letter
                </button>
            </article>
        `).join("") || `<p class="muted">Your letters will live here.</p>`;
    }

    document.getElementById("letters-list")
        ?.addEventListener("click", event => {
            const button = event.target.closest("[data-delete-letter]");
            if (!button) return;

            data.letters = data.letters.filter(letter =>
                letter.id !== button.dataset.deleteLetter
            );

            saveData();
            renderLetters();
            updateDashboard();
        });

    // ----------------------------------------
    // 13. RIPPLE WALL
    // ----------------------------------------

    document.getElementById("ripple-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            const content = document.getElementById("ripple-content")
                .value.trim();

            if (!content) return;

            data.ripples.unshift({
                id: createId(),
                content,
                author: data.user.name,
                date: getDate()
            });

            saveData();

            document.getElementById("ripple-content").value = "";

            renderRipples();
            updateDashboard();
        });

    function renderRipples() {
        const container = document.getElementById("ripple-list");
        if (!container) return;

        container.innerHTML = data.ripples.map(note => `
            <article class="ripple-card">
                <span>✧</span>
                <p>${escapeHTML(note.content)}</p>
                <small>${escapeHTML(note.author)} · ${escapeHTML(note.date)}</small>
            </article>
        `).join("") || `<p class="muted">Leave the first little ripple.</p>`;
    }

    // ----------------------------------------
    // 14. MEMORY MUSEUM
    // ----------------------------------------

    document.getElementById("memory-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            const title = document.getElementById("memory-title")
                .value.trim();

            const content = document.getElementById("memory-content")
                .value.trim();

            if (!title) return;

            data.memories.unshift({
                id: createId(),
                title,
                content,
                date: getDate()
            });

            saveData();

            event.target.reset();

            renderMemories();
            updateDashboard();
        });

    function renderMemories() {
        const container = document.getElementById("memories-list");
        if (!container) return;

        container.innerHTML = data.memories.map(memory => `
            <article class="memory-card">
                <span>✧</span>
                <h3>${escapeHTML(memory.title)}</h3>
                <p>${escapeHTML(memory.content)}</p>
                <small>${escapeHTML(memory.date)}</small>
                <button class="text-button"
                    data-delete-memory="${escapeHTML(memory.id)}">
                    Remove memory
                </button>
            </article>
        `).join("") || `<p class="muted">Your little moments will appear here.</p>`;
    }

    document.getElementById("memories-list")
        ?.addEventListener("click", event => {
            const button = event.target.closest("[data-delete-memory]");
            if (!button) return;

            data.memories = data.memories.filter(memory =>
                memory.id !== button.dataset.deleteMemory
            );

            saveData();
            renderMemories();
            updateDashboard();
        });

    // ----------------------------------------
    // 15. COMMUNITY CALENDAR
    // ----------------------------------------

    document.getElementById("event-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            const title = document.getElementById("event-title")
                .value.trim();

            const date = document.getElementById("event-date").value;

            const description = document.getElementById("event-description")
                .value.trim();

            if (!title || !date) return;

            data.events.push({
                id: createId(),
                title,
                date,
                description
            });

            data.events.sort((a, b) =>
                a.date.localeCompare(b.date)
            );

            saveData();

            event.target.reset();
            renderEvents();
        });

    function renderEvents() {
        const container = document.getElementById("events-list");
        if (!container) return;

        container.innerHTML = data.events.map(event => `
            <article class="post-card">
                <span class="muted">${escapeHTML(event.date)}</span>
                <h3>${escapeHTML(event.title)}</h3>
                <p>${escapeHTML(event.description)}</p>
                <button class="text-button"
                    data-delete-event="${escapeHTML(event.id)}">
                    Remove event
                </button>
            </article>
        `).join("") || `<p class="muted">No events have been added yet.</p>`;
    }

    document.getElementById("events-list")
        ?.addEventListener("click", event => {
            const button = event.target.closest("[data-delete-event]");
            if (!button) return;

            data.events = data.events.filter(item =>
                item.id !== button.dataset.deleteEvent
            );

            saveData();
            renderEvents();
        });

    // ----------------------------------------
    // 16. OWNERS DESK — DEMO ONLY
    // ----------------------------------------

    document.getElementById("announcement-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            const content = document.getElementById("announcement-content")
                .value.trim();

            if (!content) return;

            data.announcements.unshift({
                id: createId(),
                content,
                date: getDate(),
                author: data.user.name
            });

            saveData();

            event.target.reset();
            renderAnnouncements();
        });

    function renderAnnouncements() {
        const container = document.getElementById("announcements-list");
        if (!container) return;

        container.innerHTML = data.announcements.map(item => `
            <article class="post-card">
                <p>${escapeHTML(item.content)}</p>
                <span class="muted">
                    ${escapeHTML(item.author)} · ${escapeHTML(item.date)}
                </span>
                <button class="text-button"
                    data-delete-announcement="${escapeHTML(item.id)}">
                    Delete announcement
                </button>
            </article>
        `).join("") || `<p class="muted">No announcements yet.</p>`;
    }

    document.getElementById("announcements-list")
        ?.addEventListener("click", event => {
            const button = event.target.closest("[data-delete-announcement]");
            if (!button) return;

            data.announcements = data.announcements.filter(item =>
                item.id !== button.dataset.deleteAnnouncement
            );

            saveData();
            renderAnnouncements();
        });

    document.getElementById("question-form")
        ?.addEventListener("submit", event => {
            event.preventDefault();

            data.question = document.getElementById("weekly-question")
                .value.trim();

            saveData();
            renderQuestion();
            event.target.reset();
        });

    function renderQuestion() {
        const container = document.getElementById("question-display");
        if (!container) return;

        container.textContent = data.question ||
            "No weekly question has been published yet.";
    }

    // ----------------------------------------
    // 17. DASHBOARD AND STATISTICS
    // ----------------------------------------

    function updateDashboard() {
        if (!data.user) return;

        document.getElementById("member-name").textContent =
            data.user.name;

        const contributions = Object.values(data.posts)
            .flat()
            .filter(post => post.email === data.user.email)
            .length;

        document.getElementById("contribution-count").textContent =
            contributions + data.ripples.filter(
                item => item.author === data.user.name
            ).length;

        document.getElementById("memory-count").textContent =
            data.memories.length;

        document.getElementById("journal-count").textContent =
            data.journals.length;

        renderSpaces();
    }

    // ----------------------------------------
    // 18. INITIAL RENDER
    // ----------------------------------------

    renderSpaces();
    renderJournals();
    renderLetters();
    renderRipples();
    renderMemories();
    renderEvents();
    renderAnnouncements();
    renderQuestion();
    updateHeader();
    updateDashboard();

});
