# BEYOND — MVP Technical Documentation & Evidence

> **Project:** BEYOND  
> **Track:** Track 2 — Community  
> **Competition:** Tatweer Hackathon — Edition 2  
> **Repository:** [View Source Code](ADD_GITHUB_REPOSITORY_LINK)  
> **Live Website:** [Visit BEYOND](ADD_LIVE_WEBSITE_LINK)

---

# 1. Product Demonstration & Evidence

BEYOND is demonstrated through a functional web application. The following links provide direct access to the platform and evidence of its implemented features.

### 1.1 Live Website

**Website:** [Open BEYOND](ADD_LIVE_WEBSITE_LINK)

### 1.2 Full MVP Demonstration

**Demo Video:** [Watch the BEYOND Walkthrough](ADD_DEMO_VIDEO_LINK)

*This demonstration showcases the platform's navigation, user experience and implemented community features.*

### 1.3 Feature Demonstrations

| Feature | Evidence |
|---|---|
| Joining & Profile Creation | [Watch / View](ADD_LINK) |
| Commons | [Watch / View](ADD_LINK) |
| Our Journal | [Watch / View](ADD_LINK) |
| Inspiration Board | [Watch / View](ADD_LINK) |
| Gallery | [Watch / View](ADD_LINK) |
| Around the Globe | [Watch / View](ADD_LINK) |

### 1.4 Screenshots

Screenshots of the working application can be found below.

**Welcome & Joining Experience**

![BEYOND Welcome Page](screenshots/welcome.png)

**Community — Commons**

![BEYOND Commons](screenshots/commons.png)

**Our Journal**

![BEYOND Journal](screenshots/journal.png)

**Inspiration Board**

![BEYOND Inspiration Board](screenshots/inspiration.png)

**Gallery**

![BEYOND Gallery](screenshots/gallery.png)

**Around the Globe**

![BEYOND Around the Globe](screenshots/around-the-globe.png)

---

# 2. System Architecture & Data Flow

BEYOND follows a component-based web architecture built using React. Its interface is organised into individual pages and reusable components, while data is managed through browser storage and Supabase backend services.

### 2.1 System Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[BEYOND Web Application]
    B --> C[React Frontend]
    C --> D[React Router]

    D --> E[Join and Profile]
    D --> F[Commons]
    D --> G[Our Journal]
    D --> H[Inspiration Board]
    D --> I[Gallery]
    D --> J[Around the Globe]
    D --> K[Other Community Pages]

    E --> L[Supabase Authentication]
    F --> M[Browser Local Storage]
    G --> M
    H --> M

    I --> N[Supabase Database]
    I --> O[Supabase Storage]

    J --> N
    J --> O

    L --> P[Authenticated User Session]
    M --> Q[Locally Persisted Content]
    N --> R[Community Data]
    O --> S[Uploaded Images]
```

### 2.2 How the System Works

**User Entry and Authentication**

Users enter BEYOND through the welcome and joining experience. They can create a pseudonym-based profile, select interests and introduce themselves.

Supabase Anonymous Authentication establishes an authenticated session without requiring conventional email-and-password registration.

**Frontend and Navigation**

React powers the frontend, while React Router manages navigation between the platform's different sections.

**Data Management**

The application uses two complementary approaches:

- Browser Local Storage stores selected user-created content locally.
- Supabase provides authentication, database functionality and cloud image storage for implemented features.

**Image and Content Handling**

Gallery and country contributions use Supabase Storage for image uploads, with associated information maintained through database records.

---

# 3. Technical Notes

### 3.1 Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend application |
| Vite | Development and production build system |
| JavaScript / JSX | Application logic |
| React Router | Navigation |
| Supabase | Authentication, database and cloud storage |
| CSS | Interface design and styling |
| React Simple Maps | Interactive geographical map |
| Local Storage | Browser-side persistence |
| GitHub | Version control |
| GitHub Actions | Deployment workflow |

### 3.2 Main Implementation Files

| File | Responsibility |
|---|---|
| `src/pages/Join.jsx` | Joining experience and profile creation |
| `src/pages/Interior.jsx` | Main community interface and navigation |
| `src/pages/Gallery.jsx` | Gallery functionality |
| `src/pages/WorldMap.css` | Geographical exploration styling |
| `src/lib/supabase.js` | Supabase client configuration |
| `src/App.jsx` | Main application routing |
| `src/pages/` | Individual platform experiences |

### 3.3 Backend Structure

BEYOND uses Supabase for backend-connected features.

**Authentication**
- Anonymous authentication.
- Authenticated user sessions.

**Database**
- `gallery_posts`: Gallery submission information.
- `globe_posts`: Country-related contributions.

**Storage**
- `beyond-gallery`: Uploaded image content.

### 3.4 Running the Application Locally

Clone the repository and install dependencies:

```bash
git clone ADD_GITHUB_REPOSITORY_LINK
cd Beyond
npm install
```

Configure the required Supabase environment variables in `.env` according to the application's configuration.

Start the development server:

```bash
npm run dev
```

Generate a production build:

```bash
npm run build
```

The production-ready application is generated in the `dist/` directory.

---

# 4. Novelty & Technical Innovation

BEYOND's innovation lies in its approach to digital participation.

Conventional online communities centred on long-term health conditions often focus primarily on diagnosis-specific discussions and support. BEYOND instead creates a shared digital environment where participation is not limited to conversations about illness.

### 4.1 Identity Beyond Circumstances

The pseudonym-based joining experience allows users to establish a digital identity through a chosen name, profile image, interests and personal introduction.

**Implementation:** `src/pages/Join.jsx`

### 4.2 A Multi-Dimensional Community

BEYOND brings together different forms of participation:

- **Commons:** Community interaction and shared conversations.
- **Our Journal:** Personal writing and self-expression.
- **Inspiration Board:** Creative spaces and interest-based activities.
- **Gallery:** Visual storytelling.
- **Around the Globe:** Cultural exploration and geographical discovery.
- **Daily Questions:** Reflection and community engagement.

Rather than relying on a single discussion format, the platform offers multiple ways to participate according to individual interests and preferences.

### 4.3 Cultural Exploration as Digital Participation

Around the Globe extends the community beyond geographical limitations.

The interactive map provides an opportunity to discover countries, traditions and cultural experiences through country-based content and contributions.

**Implementation:** WorldMap component and its integration within the main application.

### 4.4 Privacy-Conscious Participation

Pseudonym-based profiles and anonymous authentication reduce the emphasis on public identity and allow participation without conventional account credentials.

### 4.5 Hybrid Data Architecture

The combination of browser-based persistence and backend-connected functionality provides a foundation for different types of interactions and future expansion.

---

# 5. What Is Real: Live Functionality vs Sample Data

The MVP combines implemented application functionality with different data-persistence methods.

| Feature | Implementation | Data Status |
|---|---|---|
| Joining and profile experience | React and Supabase authentication | Functional |
| User sessions | Supabase Authentication | Live backend |
| Commons | Browser-side content management | Local persistence |
| Our Journal | Journal creation and visibility options | Browser-side persistence |
| Inspiration Board | Creative spaces and content | Browser-side persistence |
| Gallery | Supabase database and image storage | Backend-connected |
| Around the Globe | Interactive geographical exploration | Functional |
| Country contributions | Supabase database and storage integration | Backend-connected |
| Daily Questions | Community engagement interface | Application functionality |
| Calendar | Calendar interface | Application functionality |
| Founders' Desk | Founder information | Application content |
| Our Partners | Partnership information | Application content |

### Data Transparency

- Supabase authentication and configured database/storage integrations provide backend functionality.
- Gallery submissions use the implemented database and cloud storage integrations.
- Country contributions use the implemented database and storage integrations.
- Browser Local Storage content persists on the same browser but is not automatically synchronised across devices.
- Pre-populated content and introductory information are application content, not verified live community submissions.
- The geographical map does not represent real-time user tracking.

BEYOND is a functional software MVP demonstrating its core experience and technical foundations.

---

# 6. Impact & Future Scalability

BEYOND demonstrates how technology can expand opportunities for social participation for individuals whose circumstances may limit conventional everyday interactions.

Its modular architecture provides opportunities for future development, including:

- Cross-device synchronisation.
- Expanded user profiles and account management.
- Additional country-specific cultural contributions.
- Collaborative creative spaces.
- Improved accessibility and personalisation.
- Expanded partnerships and community-led activities.

The platform is built around one central principle:

> **A person's circumstances should never define the size of their world.**

**BEYOND — A place to belong, express, explore and connect.**

---

# 7. Additional Resources

| Resource | Link |
|---|---|
| Source Code | [GitHub Repository](ADD_GITHUB_REPOSITORY_LINK) |
| Live Application | [BEYOND Website](ADD_LIVE_WEBSITE_LINK) |
| Full Demo | [Watch Demonstration](ADD_DEMO_VIDEO_LINK) |
| Additional Screenshots | [View Evidence Folder](ADD_SCREENSHOTS_FOLDER_LINK) |
