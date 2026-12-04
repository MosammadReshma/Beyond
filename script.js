// --------------------------------
// BEYOND — JAVASCRIPT
// --------------------------------


// 1. COMMUNITY SPACES

const spaces = [
    {
        id: "commons",
        name: "The Commons",
        icon: "☕",
        description: "A place for conversations, everyday updates and connecting with others."
    },
    {
        id: "gallery",
        name: "Unseen Gallery",
        icon: "🎨",
        description: "A creative space for artwork, photography and things you've made."
    },
    {
        id: "unfiltered",
        name: "Unfiltered",
        icon: "✦",
        description: "A place to express yourself honestly, without needing perfect words."
    },
    {
        id: "letters",
        name: "Letters to Keep",
        icon: "✉",
        description: "Words to yourself, to others, or to someone who matters."
    },
    {
        id: "circles",
        name: "Little Circles",
        icon: "◉",
        description: "Smaller spaces for shared interests and experiences."
    },
    {
        id: "ripple",
        name: "Ripple Wall",
        icon: "♡",
        description: "Leave little reminders and encouragement for someone."
    },
    {
        id: "memories",
        name: "Memory Museum",
        icon: "✧",
        description: "Collect the moments and memories you want to keep."
    },
    {
        id: "calendar",
        name: "Community Calendar",
        icon: "▦",
        description: "Find community events and things to look forward to."
    },
    {
        id: "globe",
        name: "Around the Globe",
        icon: "◎",
        description: "Connect with people and discover stories from around the world."
    }
];


// 2. GETTING AND SAVING DATA

// These functions save information in the browser.
// Later, the backend will replace this system.

function getData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getItem(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch (error) {
        return null;
    }
}

function saveItem(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}


// 3. CURRENT MEMBER

let currentMember = getItem("beyondMember");

let currentSpace = "commons";
let previousPage = "home";


// 4. PAGE NAVIGATION

function showPage(pageName) {
    const currentVisible = document.querySelector(".page.active");
    if (currentVisible && currentVisible.id !== pageName + "-page") {
        previousPage = currentVisible.id.replace("-page", "");
    }

    // Hide every page first
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    // Show the selected page
    const selectedPage = document.getElementById(pageName + "-page");

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update navigation highlighting
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    // Close mobile menu and show the back control outside Home
    document.querySelector(".main-nav").classList.remove("open");
    document.getElementById("global-page-tools").classList.toggle("visible", pageName !== "home");
    document.getElementById("back-button").textContent =
        previousPage === "space" ? "← Back to spaces" : "← Back";

    // Update dashboard when opened
    if (pageName === "dashboard") {
        updateDashboard();
    }

    // Load content when a page opens
    if (pageName === "journal") renderJournal();
    if (pageName === "letters") renderLetters();
    if (pageName === "ripple") renderRipples();
    if (pageName === "memories") renderMemories();
    if (pageName === "calendar") renderEvents();
    if (pageName === "owners") renderOwnersDesk();
    if (pageName === "commons") renderCommons();
    if (pageName === "wins") renderWins();
    if (pageName === "recommendations") renderRecommendations();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Listen for buttons with data-page attributes
document.addEventListener("click", function(event) {

    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        const page = pageButton.dataset.page;
        if (page === "commons") {
            showPage("commons");
        } else {
            showPage(page);
        }
    }

});


document.getElementById("back-button").addEventListener("click", function() {
    const active = document.querySelector(".page.active");
    if (active && active.id === "space-page") {
        showPage("spaces");
        return;
    }
    showPage(previousPage && previousPage !== active?.id.replace("-page", "") ? previousPage : "home");
});

// 5. RENDERING SPACE CARDS

function createSpaceCard(space) {

    return `
        <button class="space-card" data-space="${space.id}">
            <span class="space-icon">${space.icon}</span>
            <h3>${space.name}</h3>
            <p>${space.description}</p>
            <span class="space-arrow">Explore →</span>
        </button>
    `;
}
function renderSpaceCards() {

    const homeGrid = document.getElementById("home-spaces-grid");
    const allGrid = document.getElementById("all-spaces-grid");
    const dashboardGrid = document.getElementById("dashboard-spaces-grid");

    const cards = spaces.map(createSpaceCard).join("");

    homeGrid.innerHTML = spaces.slice(0, 6).map(createSpaceCard).join("");
    allGrid.innerHTML = cards;
    dashboardGrid.innerHTML = cards;
}

renderSpaceCards();


// 6. OPENING A COMMUNITY SPACE

document.addEventListener("click", function(event) {

    const card = event.target.closest("[data-space]");

    if (!card) return;

    const spaceId = card.dataset.space;

    openSpace(spaceId);
});


function openSpace(spaceId) {

    const directPages = { letters: "letters", ripple: "ripple", memories: "memories", calendar: "calendar" };
    if (directPages[spaceId]) {
        showPage(directPages[spaceId]);
        return;
    }

    currentSpace = spaceId;

    const space = spaces.find(item => item.id === spaceId);

    if (!space) return;

    document.getElementById("space-title").textContent = space.name + ".";
    document.getElementById("space-description").textContent = space.description;

    document.getElementById("space-eyebrow").textContent =
        space.name.toUpperCase();

    document.getElementById("post-content").value = "";

    if (spaceId === "commons") {
        showPage("commons");
        renderCommons();
        return;
    }

    showPage("space");

    renderSpacePosts();
}


// 7. COMMUNITY POSTS

document.getElementById("post-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentMember) {
        openAuthModal();
        return;
    }

    const content = document.getElementById("post-content").value.trim();

    if (!content) return;

    const posts = getData("beyondPosts");

    const newPost = {
        id: Date.now(),
        space: currentSpace,
        author: currentMember.name,
        content: content,
        date: new Date().toLocaleString()
    };

    posts.unshift(newPost);

    saveData("beyondPosts", posts);

    document.getElementById("post-content").value = "";

    renderSpacePosts();
    updateDashboard();

});


function renderSpacePosts() {

    const container = document.getElementById("space-posts");

    const posts = getData("beyondPosts").filter(post => {
        return post.space === currentSpace;
    });

    if (posts.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                <p>It's quiet here for now.</p>
                <p>Be the first to share something.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = posts.map(post => `
        <article class="post-card">
            <h3>${escapeHTML(post.author)}</h3>
            <p>${escapeHTML(post.content)}</p>
            <div class="post-meta">${escapeHTML(post.date)}</div>
            ${post.author === currentMember?.name ? `
                <button class="delete-button" data-delete-post="${post.id}">
                    Delete your post
                </button>
            ` : ""}
        </article>
    `).join("");

}


// Delete a community post
document.addEventListener("click", function(event) {

    const deleteButton = event.target.closest("[data-delete-post]");

    if (!deleteButton) return;

    const postId = Number(deleteButton.dataset.deletePost);

    const posts = getData("beyondPosts");

    const updatedPosts = posts.filter(post => post.id !== postId);

    saveData("beyondPosts", updatedPosts);

    renderSpacePosts();
    updateDashboard();

});


// 8. SIMPLE HTML PROTECTION

// This prevents text entered by users from being treated as HTML.

function escapeHTML(text) {

    return String(text).replace(/[&<>"']/g, function(character) {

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


// 9. SIGN IN AND JOIN MODAL

const authModal = document.getElementById("auth-modal");

function openAuthModal() {

    authModal.classList.remove("hidden");

}

function closeAuthModal() {

    authModal.classList.add("hidden");

}

document.getElementById("login-button").addEventListener("click", openAuthModal);

document.querySelectorAll('[data-action="join"]').forEach(button => {
    button.addEventListener("click", openAuthModal);
});
});

document.getElementById("modal-close").addEventListener("click", closeAuthModal);


// Close modal when clicking outside the box
authModal.addEventListener("click", function(event) {

    if (event.target === authModal) {
        closeAuthModal();
    }

});


// Demo sign-in
document.getElementById("auth-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("auth-name").value.trim();
    const email = document.getElementById("auth-email").value.trim();

    if (!name || !email) return;

    currentMember = {
        name: name,
        email: email
    };

    saveItem("beyondMember", currentMember);

    closeAuthModal();

    document.getElementById("auth-form").reset();

    updateDashboard();

    showPage("dashboard");

});


// 10. SIGN OUT

document.getElementById("logout-button").addEventListener("click", function() {

    currentMember = null;

    localStorage.removeItem("beyondMember");

    showPage("home");
renderCommons();
renderWins();
renderRecommendations();

});


// 11. DASHBOARD

function updateDashboard() {

    if (!currentMember) {
        return;
    }

    document.getElementById("member-name").textContent =
        currentMember.name;

    const posts = getData("beyondPosts");
    const journal = getData("beyondJournal");
    const letters = getData("beyondLetters");
    const memories = getData("beyondMemories");

    const myPosts = posts.filter(post => {
        return post.author === currentMember.name;
    });

    document.getElementById("contribution-count").textContent =
        myPosts.length + getData("beyondRipples").filter(item => {
            return item.author === currentMember.name;
        }).length;

    document.getElementById("memory-count").textContent =
        memories.length;

    document.getElementById("journal-count").textContent =
        journal.length;

}


// 12. PERSONAL JOURNAL

document.getElementById("journal-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentMember) {
        openAuthModal();
        return;
    }

    const content = document.getElementById("journal-content").value.trim();

    if (!content) return;

    const entries = getData("beyondJournal");

    entries.unshift({
        id: Date.now(),
        content: content,
        date: new Date().toLocaleString()
    });

    saveData("beyondJournal", entries);

    document.getElementById("journal-content").value = "";

    renderJournal();
    updateDashboard();

});


function renderJournal() {

    const container = document.getElementById("journal-list");
    const entries = getData("beyondJournal");

    if (entries.length === 0) {
        container.innerHTML = `<p class="empty-message">Your journal is waiting for its first entry.</p>`;
        return;
    }

    container.innerHTML = entries.map(entry => `
        <article class="post-card">
            <p>${escapeHTML(entry.content)}</p>
            <div class="post-meta">${escapeHTML(entry.date)}</div>
            <button class="delete-button" data-delete-journal="${entry.id}">
                Delete entry
            </button>
        </article>
    `).join("");

}


document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-delete-journal]");

    if (!button) return;

    const id = Number(button.dataset.deleteJournal);

    const entries = getData("beyondJournal").filter(entry => {
        return entry.id !== id;
    });

    saveData("beyondJournal", entries);

    renderJournal();
    updateDashboard();

});


// 13. LETTERS TO KEEP

document.getElementById("letter-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentMember) {
        openAuthModal();
        return;
    }

    const title = document.getElementById("letter-title").value.trim();
    const content = document.getElementById("letter-content").value.trim();

    if (!title || !content) return;

    const letters = getData("beyondLetters");

    letters.unshift({
        id: Date.now(),
        title: title,
        content: content,
        date: new Date().toLocaleString()
    });

    saveData("beyondLetters", letters);

    document.getElementById("letter-form").reset();

    renderLetters();
    });


function renderLetters() {

    const container = document.getElementById("letters-list");
    const letters = getData("beyondLetters");

    if (letters.length === 0) {
        container.innerHTML = `<p class="empty-message">Your letters will live here.</p>`;
        return;
    }

    container.innerHTML = letters.map(letter => `
        <article class="post-card">
            <h3>${escapeHTML(letter.title)}</h3>
            <p>${escapeHTML(letter.content)}</p>
            <div class="post-meta">${escapeHTML(letter.date)}</div>
            <button class="delete-button" data-delete-letter="${letter.id}">
                Delete letter
            </button>
        </article>
    `).join("");

}


document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-delete-letter]");

    if (!button) return;

    const id = Number(button.dataset.deleteLetter);

    const letters = getData("beyondLetters").filter(letter => {
        return letter.id !== id;
    });

    saveData("beyondLetters", letters);

    renderLetters();

});


// 14. RIPPLE WALL

document.getElementById("ripple-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentMember) {
        openAuthModal();
        return;
    }

    const content = document.getElementById("ripple-content").value.trim();

    if (!content) return;

    const ripples = getData("beyondRipples");

    ripples.unshift({
        id: Date.now(),
        content: content,
        author: currentMember.name
    });

    saveData("beyondRipples", ripples);

    document.getElementById("ripple-content").value = "";

    renderRipples();
    updateDashboard();

});


function renderRipples() {

    const container = document.getElementById("ripple-list");
    const ripples = getData("beyondRipples");

    if (ripples.length === 0) {
        container.innerHTML = `<p class="empty-message">Leave the first little ripple.</p>`;
        return;
    }

    container.innerHTML = ripples.map(ripple => `
        <article class="ripple-card">
            <p>${escapeHTML(ripple.content)}</p>
            <div class="post-meta">— ${escapeHTML(ripple.author)}</div>
        </article>
    `).join("");

}


// 15. MEMORY MUSEUM

document.getElementById("memory-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentMember) {
        openAuthModal();
        return;
    }

    const title = document.getElementById("memory-title").value.trim();
    const content = document.getElementById("memory-content").value.trim();

    if (!title) return;

    const memories = getData("beyondMemories");

    memories.unshift({
        id: Date.now(),
        title: title,
        content: content,
        date: new Date().toLocaleDateString()
    });

    saveData("beyondMemories", memories);

    document.getElementById("memory-form").reset();

    renderMemories();
    updateDashboard();

});


function renderMemories() {

    const container = document.getElementById("memories-list");
    const memories = getData("beyondMemories");

    if (memories.length === 0) {
        container.innerHTML = `<p class="empty-message">Your museum is waiting for its first memory.</p>`;
        return;
    }

    container.innerHTML = memories.map(memory => `
        <article class="memory-card">
            <span class="space-icon">✧</span>
            <h3>${escapeHTML(memory.title)}</h3>
            <p>${escapeHTML(memory.content)}</p>
            <div class="post-meta">${escapeHTML(memory.date)}</div>
            <button class="delete-button" data-delete-memory="${memory.id}">
                Remove memory
            </button>
        </article>
    `).join("");

}


document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-delete-memory]");

    if (!button) return;

    const id = Number(button.dataset.deleteMemory);

    const memories = getData("beyondMemories").filter(memory => {
        return memory.id !== id;
    });

    saveData("beyondMemories", memories);

    renderMemories();
    updateDashboard();

});


// 16. COMMUNITY CALENDAR

document.getElementById("event-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (!currentMember) { openAuthModal(); return; }

    const title = document.getElementById("event-title").value.trim();
    const date = document.getElementById("event-date").value;
    const description = document.getElementById("event-description").value.trim();

    if (!title || !date) return;

    const events = getData("beyondEvents");

    events.push({
        id: Date.now(),
        title: title,
        date: date,
        description: description
            });

    // Sort events by date
    events.sort((a, b) => a.date.localeCompare(b.date));

    saveData("beyondEvents", events);

    document.getElementById("event-form").reset();

    renderEvents();

});


function renderEvents() {
    const container = document.getElementById("events-list");
    const events = getData("beyondEvents");
    if (!events.length) {
        container.innerHTML = `<p class="empty-message">No events have been added yet.</p>`;
        return;
    }
    container.innerHTML = events.map(item => `
        <article class="calendar-event">
            <div class="event-date">${escapeHTML(item.date)}</div>
            <div class="event-details">
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description || "")}</p>
                <button class="outline-button" data-join-event="${item.id}">
                    ${getData("beyondEventJoins").includes(item.id) ? "You're going" : "Join event"}
                </button>
            </div>
        </article>
    `).join("");
}

document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-delete-event]");

    if (!button) return;

    const id = Number(button.dataset.deleteEvent);

    const events = getData("beyondEvents").filter(item => {
        return item.id !== id;
    });

    saveData("beyondEvents", events);

    renderEvents();

});


// 17. OWNERS DESK

document.getElementById("announcement-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const content = document.getElementById("announcement-content").value.trim();

    if (!content) return;

    const announcements = getData("beyondAnnouncements");

    announcements.unshift({
        id: Date.now(),
        content: content,
        date: new Date().toLocaleString()
    });

    saveData("beyondAnnouncements", announcements);

    document.getElementById("announcement-form").reset();

    renderOwnersDesk();
    renderCommons();

});


document.getElementById("question-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const question = document.getElementById("weekly-question").value.trim();

    if (!question) return;

    saveItem("beyondQuestion", question);

    document.getElementById("question-form").reset();

    renderOwnersDesk();
    renderCommons();

});


function renderOwnersDesk() {

    const announcements = getData("beyondAnnouncements");

    const container = document.getElementById("announcements-list");

    if (announcements.length === 0) {
        container.innerHTML = `<p class="empty-message">No announcements yet.</p>`;
    } else {

        container.innerHTML = announcements.map(item => `
            <article class="post-card">
                <p>${escapeHTML(item.content)}</p>
                <div class="post-meta">${escapeHTML(item.date)}</div>
                <button class="delete-button" data-delete-announcement="${item.id}">
                    Delete announcement
                </button>
            </article>
        `).join("");

    }

    const question = getItem("beyondQuestion");

    document.getElementById("question-display").textContent =
        question || "No weekly question has been published yet.";

    document.getElementById("owner-announcement-count").textContent = announcements.length;
    document.getElementById("owner-event-count").textContent = getData("beyondEvents").length;
    document.getElementById("owner-quote-count").textContent = getItem("beyondQuote") ? 1 : 0;
    renderCommons();
}


document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-delete-announcement]");

    if (!button) return;

    const id = Number(button.dataset.deleteAnnouncement);

    const announcements = getData("beyondAnnouncements").filter(item => {
        return item.id !== id;
    });

    saveData("beyondAnnouncements", announcements);

    renderOwnersDesk();

});



document.getElementById("commons-conversation-button").addEventListener("click", function() {
    currentSpace = "commons";
    const space = spaces.find(item => item.id === "commons");
    document.getElementById("space-title").textContent = space.name + ".";
    document.getElementById("space-description").textContent = space.description;
    document.getElementById("space-eyebrow").textContent = space.name.toUpperCase();
    showPage("space");
    renderSpacePosts();
});

// EXTRA COMMUNITY FEATURES

function renderCommons() {
    const announcements = getData("beyondAnnouncements");
    const announcementContainer = document.getElementById("commons-announcements");
    announcementContainer.innerHTML = announcements.length ? announcements.map(item => `
        <article class="post-card compact-post">
            <p>${escapeHTML(item.content)}</p>
            <div class="post-meta">${escapeHTML(item.date)}</div>
            <button class="outline-button" data-join-announcement="${item.id}">
                ${getData("beyondAnnouncementJoins").includes(item.id) ? "Joined" : "Join announcement"}
            </button>
        </article>
    `).join("") : `<p class="empty-message">No announcements yet. Check back soon.</p>`;

    document.getElementById("commons-question").textContent =
        getItem("beyondQuestion") || "The organizers haven’t posted this week’s question yet.";
    const quote = getItem("beyondQuote");
    document.getElementById("commons-quote").textContent =
        quote ? `“${quote.content}”${quote.credit ? " — " + quote.credit : ""}` :
        "A quote from the organizers will appear here.";
}

function renderWins() {
    const wins = getData("beyondWins");
    const container = document.getElementById("wins-list");
    container.innerHTML = wins.length ? wins.map(win => `
        <article class="win-card">
            <span class="win-spark">✦</span>
            <p>${escapeHTML(win.content)}</p>
            <div class="post-meta">Shared by ${escapeHTML(win.author)} · ${escapeHTML(win.date)}</div>
        </article>
    `).join("") : `<p class="empty-message">Your community’s small wins will show up here.</p>`;
}

document.getElementById("win-form").addEventListener("submit", function(event) {
        event.preventDefault();
    if (!currentMember) { openAuthModal(); return; }
    const content = document.getElementById("win-content").value.trim();
    if (!content) return;
    const wins = getData("beyondWins");
    wins.unshift({ id: Date.now(), content, author: currentMember.name, date: new Date().toLocaleDateString() });
    saveData("beyondWins", wins);
    this.reset();
    renderWins();
});

function renderRecommendations() {
    const items = getData("beyondRecommendations");
    const container = document.getElementById("recommendations-list");
    container.innerHTML = items.length ? items.map(item => `
        <article class="recommendation-card">
            <span class="recommendation-type">${escapeHTML(item.type)}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.note)}</p>
            <div class="post-meta">Recommended by ${escapeHTML(item.author)} · ${escapeHTML(item.date)}</div>
        </article>
    `).join("") : `<p class="empty-message">No recommendations yet. Be the first to share something you love.</p>`;
}

document.getElementById("recommendation-form").addEventListener("submit", function(event) {
    event.preventDefault();
    if (!currentMember) { openAuthModal(); return; }
    const type = document.getElementById("recommendation-type").value;
    const title = document.getElementById("recommendation-title").value.trim();
    const note = document.getElementById("recommendation-note").value.trim();
    if (!title || !note) return;
    const items = getData("beyondRecommendations");
    items.unshift({ id: Date.now(), type, title, note, author: currentMember.name, date: new Date().toLocaleDateString() });
    saveData("beyondRecommendations", items);
    this.reset();
    renderRecommendations();
});

// Owners Desk create menu: choose which editor to open
const ownersPlus = document.getElementById("owners-plus");
const ownersMenu = document.getElementById("owners-create-menu");
ownersPlus.addEventListener("click", function() {
    const isOpen = !ownersMenu.classList.contains("hidden");
    ownersMenu.classList.toggle("hidden", isOpen);
    ownersPlus.setAttribute("aria-expanded", String(!isOpen));
});

document.querySelectorAll("[data-owner-create]").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".owner-editor").forEach(editor => editor.classList.add("hidden"));
        const editor = document.getElementById("owner-" + this.dataset.ownerCreate + "-editor");
        if (editor) editor.classList.remove("hidden");
        ownersMenu.classList.add("hidden");
        ownersPlus.setAttribute("aria-expanded", "false");
    });
});

document.getElementById("quote-form").addEventListener("submit", function(event) {
    event.preventDefault();
    const content = document.getElementById("quote-content").value.trim();
    const credit = document.getElementById("quote-credit").value.trim();
    if (!content) return;
    saveItem("beyondQuote", { content, credit, date: new Date().toLocaleDateString() });
    this.reset();
    document.getElementById("owner-quote-editor").classList.add("hidden");
    renderOwnersDesk();
    renderCommons();
});

// Join/RSVP interactions for announcements and calendar events
document.addEventListener("click", function(event) {
    const announcementButton = event.target.closest("[data-join-announcement]");
    if (announcementButton) {
        if (!currentMember) { openAuthModal(); return; }
        const id = Number(announcementButton.dataset.joinAnnouncement);
        const joined = getData("beyondAnnouncementJoins");
        if (!joined.includes(id)) joined.push(id);
        saveData("beyondAnnouncementJoins", joined);
        renderCommons();
    }

    const eventButton = event.target.closest("[data-join-event]");
    if (eventButton) {
        if (!currentMember) { openAuthModal(); return; }
        const id = Number(eventButton.dataset.joinEvent);
        const joined = getData("beyondEventJoins");
        if (!joined.includes(id)) joined.push(id);
        saveData("beyondEventJoins", joined);
        renderEvents();
    }
});

// 18. DARK MODE

const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    themeButton.textContent = theme === "dark" ? "☀" : "☾";

    saveItem("beyondTheme", theme);

}

const savedTheme = getItem("beyondTheme") || "light";

applyTheme(savedTheme);

themeButton.addEventListener("click", function() {

    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    applyTheme(newTheme);

});


// 19. MOBILE MENU

document.getElementById("menu-button").addEventListener("click", function() {

    document.querySelector(".main-nav").classList.toggle("open");

});


// 20. INITIAL PAGE

if (currentMember) {

    updateDashboard();

}

showPage("home");
renderCommons();
renderWins();
renderRecommendations();
