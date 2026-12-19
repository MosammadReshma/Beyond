
import beyondLogo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Heart,
  Sparkles,
  Mail,
  Globe2,
  Palette,
} from 'lucide-react';
import '../App.css';

import welcomeIllustration from '../assets/beyond-welcome-illustration.jpeg';

function Welcome() {
  return (
    <main className="welcome-page">
      <nav className="top-nav">
        <Link to="/" className="brand">
  <img src={beyondLogo} alt="" className="brand-butterfly" />
  <span>eyond</span>
</Link>

        <div className="nav-links">
          <a href="#story">Our Story</a>
          <a href="#purpose">Our Purpose</a>
          <a href="#community">The Community</a>
        </div>

        <Link to="/login" className="nav-join">
          Log in
        </Link>

        <Link to="/join" className="nav-join">
          Join us <ArrowRight size={15} />
        </Link>
      </nav>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-decoration star-one">✧</div>
        <div className="hero-decoration flower-two">❀</div>
        <div className="hero-decoration star-two">✦</div>

    
<div className="hero-text beyond-hero-text">

  <div className="beyond-opening">

    <h1>
          Life is not defined by the roads that change,
  but by the horizons that remain.
  <span className="opening-highlight"> Look BEYOND</span>
</h1>
  </div>

  <div className="beyond-community-intro">
    <p className="community-for">
      For the dreamers, the explorers, the creators,
      the quiet adventurers whose journeys take a
      different path and for the ones who go
      <span> BEYOND,</span>
    </p>

    <h2>This is for you...</h2>
  </div>

  <div className="beyond-description">
    <p>
      BEYOND is a community created for individuals
      living with cancer, chronic illnesses and other
      long-term health conditions. A place where life
      extends beyond diagnoses and daily challenges,
      where friendships bloom, stories find their voice
      and new possibilities unfold.
    </p>

    <p>
      Because being part of a community should be about
      everything you are, not just what you're going through.
    </p>
  </div>

  <div className="beyond-closing">
  <h2>
    Your journey is uniquely yours.
    <span> But you never have to explore the world alone.</span>
  </h2>
</div>

  <div className="hero-buttons">
    <Link to="/join" className="primary-button">
      Find your place <ArrowRight size={17} />
    </Link>

    <a href="#story" className="text-button">
      Get to know us
    </a>
  </div>

</div>


        {/* NEW BEYOND ILLUSTRATION */}

        <div className="hero-art">
  <div className="polaroid">
    <div className="polaroid-photo">
      <img
        src={welcomeIllustration}
        alt="A young girl looking towards a butterfly"
        className="welcome-illustration"
      />
    </div>

    <div className="polaroid-caption handwritten">
      Your world is still full of wonder. ♡
    </div>
  </div>

<span className="floating-note note-left">
  keep exploring ♡
</span>
</div>

        <a href="#story" className="scroll-cue">
          <span>Scroll to explore</span>
          <ArrowDown size={16} />
        </a>
      </section>

      {/* OUR STORY */}

      <section className="story-section paper-section" id="story">

        <div className="section-heading">
          <span className="eyebrow">
            THE STORY BEHIND BEYOND
          </span>

          <h2>
            Because the world<br />
            should never feel out of reach.
          </h2>
        </div>

        <div className="story-content">

          <div className="story-illustration">
            <div className="story-circle">
              <span>♡</span>
              <p>
                Your world is bigger<br />
                than your circumstances.
              </p>
            </div>

            <span className="story-doodle doodle-one">✧</span>
            <span className="story-doodle doodle-two">❀</span>
          </div>

          <div className="story-copy">

            <p>
              Living with cancer, a chronic illness or another
              long-term condition can sometimes mean experiencing
              the world differently. Distance, circumstances and
              everyday limitations can make places, experiences
              and connections feel harder to reach.
            </p>

            <p>
              But the desire to discover, create, experience,
              express and connect doesn't disappear.
            </p>

            <p>
              We created BEYOND with the belief that nobody
              should have to lose their sense of belonging or
              exploration because of what they are going through.
            </p>

            <p>
              Through shared stories, creative spaces, cultural
              exploration and meaningful connections, we hope
              to bring a little more of the world within reach.
            </p>

            <p className="handwritten story-signoff">
              Your circumstances are a part of your story,
              never the whole of it. ♡
            </p>

          </div>
        </div>
      </section>

      {/* OUR PURPOSE */}

      <section className="purpose-section" id="purpose">

        <div className="section-heading centered">

          <span className="eyebrow">
            WHAT WE HOPE TO CREATE
          </span>

          <h2>
            More than a website.
            <br />
            <span>A world without boundaries.</span>
          </h2>

          <p>
            A space where people can continue to discover
            themselves, experience the world and find
            connections beyond their circumstances.
          </p>

        </div>

        <div className="purpose-grid">

          <article className="purpose-note note-pink">
            <Heart size={25} />

            <h3>Belonging</h3>

            <p>
              A welcoming space for people who deserve to feel
              included, understood and connected without
              being defined by their circumstances.
            </p>

            <span className="handwritten">
              you belong here ♡
            </span>
          </article>

          <article className="purpose-note note-lilac">
            <Palette size={25} />

            <h3>Expression</h3>

            <p>
              A place to share creativity, thoughts, stories,
              interests and the little things that make
              each person who they are.
            </p>

            <span className="handwritten">
              your story matters
            </span>
          </article>

          <article className="purpose-note note-blue">
            <Globe2 size={25} />

            <h3>Exploration</h3>

            <p>
              Discover places, traditions and cultures across
              the world, bringing experiences closer even when
              physical travel isn't possible.
            </p>

            <span className="handwritten">
              the world is still yours
            </span>
          </article>

          <article className="purpose-note note-yellow">
            <Sparkles size={25} />

            <h3>Connection</h3>

            <p>
              Meet people, discover shared interests,
              exchange experiences and create connections
              that reach beyond geographical boundaries.
            </p>

            <span className="handwritten">
              distance needn't divide us ♡
            </span>
          </article>

        </div>
      </section>

      {/* OUR COMMUNITY */}

      <section className="community-section paper-section" id="community">

        <div className="section-heading centered">

          <span className="eyebrow">
            A GLIMPSE INTO OUR WORLD
          </span>

          <h2>
            A little world to discover.
            <br />
            A place to call your own.
          </h2>

          <p>
            Every corner of BEYOND is an invitation to
            experience something new, share something meaningful
            or discover a little more of the world.
          </p>

        </div>

        <div className="community-grid">

          <div className="community-card gallery-card">

            <div className="mini-illustration">🎨</div>

            <h3>Arts Gallery</h3>

            <p>
              Discover and share creativity, imagination
              and the beauty of seeing the world differently.
            </p>

          </div>

          <div className="community-card journal-card">

            <div className="mini-illustration">📖</div>

            <h3>Our Journal</h3>

            <p>
              A personal space for thoughts, reflections,
              stories and everything in between.
            </p>

          </div>

          <div className="community-card globe-card">
            <div className="mini-illustration">🌍</div>

            <h3>Around the Globe</h3>

            <p>
              Travel through cultures, traditions, places
              and memories, bringing the world closer
              regardless of physical distance.
            </p>

          </div>

          <div className="community-card people-card">

            <div className="mini-illustration">💌</div>

            <h3>Commons</h3>

            <p>
              Share experiences, discover common interests
              and find people who make the world feel
              a little less distant.
            </p>

          </div>

        </div>

        <p className="handwritten community-note">
          Because there's so much more to experience... ♡
        </p>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-brand">

  <img src={beyondLogo} alt="" className="brand-butterfly" />
  <span>eyond</span>

          <p>
            A world to explore. A space to belong.
            A life beyond circumstances.
          </p>

        </div>

        <div className="footer-links">

          <a href="#story">Our Story</a>

          <a href="#purpose">Our Purpose</a>

          <a href="mailto:hello@beyond-community.example">
            <Mail size={15} /> Contact
          </a>

        </div>

        <p className="disclaimer">
          BEYOND is a community for connection, expression
          and exploration. It is not a medical service and
          does not provide medical advice, diagnosis or
          treatment. For health concerns, please speak
          with a qualified healthcare professional.
        </p>

        <p className="copyright">
          Made with care ♡ · Beyond
        </p>

      </footer>
    </main>
  );
}

export default Welcome;
