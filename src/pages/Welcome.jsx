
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

function Welcome() {
  return (
    <main className="welcome-page">
      <nav className="top-nav">
        <Link to="/" className="brand">
          <span className="brand-flower">✿</span>
          beyond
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

      <section className="hero">
        <div className="hero-decoration flower-one">✿</div>
        <div className="hero-decoration star-one">✧</div>
        <div className="hero-decoration flower-two">❀</div>
        <div className="hero-decoration star-two">✦</div>

        <div className="hero-text">
          <p className="eyebrow">YOU'RE MORE THAN WHAT YOU'RE GOING THROUGH</p>
          <h1>
            Welcome to
            <span>Beyond.</span>
          </h1>
          <p className="hero-description">
             A little corner for those navigating life's challenges, finding new ways
  to connect, create, explore and belong. ♡
          </p>

          <div className="hero-buttons">
           <Link to="/join" className="primary-button">
  Find your place <ArrowRight size={17} />
</Link>
            <a href="#story" className="text-button">
              Get to know us
            </a>
          </div>

          <p className="handwritten hero-note">
            There's room for you here ♡
          </p>
        </div>

        <div className="hero-art">
          <div className="art-paper">
            <div className="art-top-note">little things, big feelings</div>
            <div className="art-sun">☼</div>
            <div className="art-flower">✿</div>
            <div className="art-heart">♡</div>
            <div className="art-cloud">☁</div>
            <div className="art-bottom-note">you belong here.</div>
          </div>
          <span className="floating-note note-left">create ✎</span>
          <span className="floating-note note-right">connect ♡</span>
        </div>

        <a href="#story" className="scroll-cue">
          <span>Scroll to explore</span>
          <ArrowDown size={16} />
        </a>
      </section>

      <section className="story-section paper-section" id="story">
        <div className="section-heading">
          <span className="eyebrow">THE STORY BEHIND BEYOND</span>
          <h2>Sometimes, all we need<br />is a place that understands.</h2>
        </div>

        <div className="story-content">
          <div className="story-illustration">
            <div className="story-circle">
              <span>♡</span>
              <p>little by little,<br />we find our people.</p>
            </div>
            <span className="story-doodle doodle-one">✧</span>
            <span className="story-doodle doodle-two">❀</span>
          </div>

          <div className="story-copy">
            <p>
              Life doesn't always move in the direction we imagine.
              Sometimes our worlds become smaller, our plans change,
              and the things we once found easy can feel far away.
            </p>
            <p>
              But our curiosity, creativity, stories and need for
              connection don't disappear.
            </p>
            <p>
              Beyond was imagined as a little corner of the internet
              where people can express themselves, discover new things,
              share what they love and find a sense of belonging.
            </p>
            <p className="handwritten story-signoff">
              A space to feel seen, heard and included. ♡
            </p>
          </div>
        </div>
      </section>

      <section className="purpose-section" id="purpose">
        <div className="section-heading centered">
          <span className="eyebrow">WHAT WE BELIEVE IN</span>
          <h2>More than a website.<br /><span>A little world of possibilities.</span></h2>
          <p>
            We want to make room for the parts of life that deserve
            to keep growing.
          </p>
        </div>

        <div className="purpose-grid">
          <article className="purpose-note note-pink">
            <Heart size={25} />
            <h3>Belonging</h3>
            <p>A welcoming space where every story deserves to be heard.</p>
            <span className="handwritten">you matter here ♡</span>
          </article>

          <article className="purpose-note note-lilac">
            <Palette size={25} />
            <h3>Expression</h3>
            <p>Share your creativity, ideas, interests and little discoveries.</p>
            <span className="handwritten">make something lovely</span>
          </article>

          <article className="purpose-note note-blue">
            <Globe2 size={25} />
            <h3>Exploration</h3>
            <p>Discover places, traditions and cultures from wherever you are.</p>
            <span className="handwritten">the world is still yours</span>
          </article>

          <article className="purpose-note note-yellow">
            <Sparkles size={25} />
            <h3>Connection</h3>
            <p>Meet people who share your interests and celebrate little moments.</p>
            <span className="handwritten">together, beyond</span>
          </article>
        </div>
      </section>

      <section className="community-section paper-section" id="community">
        <div className="section-heading centered">
          <span className="eyebrow">A GLIMPSE INTO OUR WORLD</span>
          <h2>There's something here<br />for every little part of you.</h2>
        </div>

        <div className="community-grid">
          <div className="community-card gallery-card">
            <div className="mini-illustration">🎨</div>
            <h3>Arts Gallery</h3>
            <p>A home for the things you create.</p>
          </div>
          <div className="community-card journal-card">
            <div className="mini-illustration">📖</div>
            <h3>Journal</h3>
            <p>A little space for your thoughts and stories.</p>
          </div>
          <div className="community-card globe-card">
            <div className="mini-illustration">🌍</div>
            <h3>Around the Globe</h3>
            <p>Explore the world, one story at a time.</p>
          </div>
          <div className="community-card people-card">
            <div className="mini-illustration">💌</div>
            <h3>Community</h3>
            <p>Find conversations, interests and connections.</p>
          </div>
        </div>

        <p className="handwritten community-note">
          And this is only the beginning...
        </p>
      </section>


      <footer className="footer">
        <div className="footer-brand">
          <span className="brand-flower">✿</span>
          beyond
          <p>A little space to belong, create and explore.</p>
        </div>
        <div className="footer-links">
          <a href="#story">Our Story</a>
          <a href="#purpose">Our Purpose</a>
          <a href="mailto:hello@beyond-community.example"><Mail size={15} /> Contact</a>
        </div>
        <p className="disclaimer">
          Beyond is a community for connection and expression. It is not a
          medical service and does not provide medical advice, diagnosis or treatment.
          For health concerns, please speak with a qualified healthcare professional.
        </p>
        <p className="copyright">Made with care ♡ · Beyond</p>
      </footer>
    </main>
  );
}

export default Welcome;
