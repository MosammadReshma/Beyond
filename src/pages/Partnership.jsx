
import {
  Heart,
  Sparkles,
  MapPin,
  Palette,
  Sprout,
  MessageCircleHeart,
  Brain,
  Users,
  Flower2,
  Quote,
  ArrowUpRight,
} from "lucide-react";

import theraspaceLogo from "../assets/theraspace-logo.jpeg";
import theraspaceRoom from "../assets/theraspace-room.jpeg";

import "./Partnership.css";

const services = [
  {
    icon: Sprout,
    title: "Life skills development",
    description: "Individual sessions focused on developing essential everyday skills.",
  },
  {
    icon: Sparkles,
    title: "Personal growth",
    description: "Personal development and self-discovery programmes.",
  },
  {
    icon: Brain,
    title: "Emotional awareness",
    description: "Building emotional awareness and stress management skills.",
  },
  {
    icon: MessageCircleHeart,
    title: "Communication",
    description: "Exploring communication and healthy relationship skills.",
  },
  {
    icon: Palette,
    title: "Creative expression",
    description: "Art-based activities that encourage creativity and self-expression.",
  },
  {
    icon: Users,
    title: "Community workshops",
    description: "Workshops and psychoeducational programmes.",
  },
  {
    icon: Flower2,
    title: "Creative studio",
    description: "A dedicated space for meaningful personal time and expression.",
  },
];

export default function Partnership() {
  return (
    <div className="page partnership-page">

      <section className="partnership-heading">
        <span className="eyebrow">GROWING TOGETHER</span>
        <h1>Our Partners <span>✿</span></h1>
        <p>
          Good things grow when people come together.
          This is a little space to celebrate the organisations
          and people who believe in what Beyond is building.
        </p>
      </section>

      <section className="partner-feature">
        <div className="partner-flower">✿</div>

        <span className="eyebrow">OUR FIRST PARTNER</span>

        {/* THERASPACE LOGO */}
        <div className="partner-logo-frame">
          <img
            src={theraspaceLogo}
            alt="TheraSpace logo"
          />
        </div>

        <h2>TheraSpace</h2>

        <p className="partner-official-name">
          Lifestyle Development Consultancy
        </p>

        <div className="partner-location">
          <MapPin size={16} />
          Abu Dhabi, United Arab Emirates
        </div>

        <p className="partner-intro">
          Founded by <strong>Noura Al Ameri</strong>, TheraSpace is a
          lifestyle development and psychological well-being centre
          that offers a safe, supportive and welcoming environment
          where individuals can explore themselves, develop essential
          life skills, express their creativity and grow at their own pace.
        </p>

        <div className="partner-divider" />

        <div className="partner-story">
          <h3>A little about our connection</h3>
          <p>
            Beyond is built on the belief that connection, creativity
            and belonging should have room to grow. We hope to create
            a community where people who feel disconnected fromt he world can discover interests, share
            experiences and feel a sense of connection.
          </p>
          <p>
            TheraSpace's emphasis on personal growth, self-discovery
            and creative expression reflects values that are meaningful
            to our vision. We are grateful to have them alongside us
            as we continue developing Beyond.
          </p>
        </div>

        <div className="partner-thankyou">
          <Heart size={19} />
          <span>Here's to meaningful ideas and growing together.</span>
        </div>
      </section>

      {/* WHAT THERASPACE OFFERS */}
      <section className="partner-services">
        <div className="partner-section-heading">
          <span className="eyebrow">A SPACE TO EXPLORE</span>
          <h2>What TheraSpace offers</h2>
          <p>
            Opportunities for self-discovery, learning and creative expression.
          </p>
        </div>

        <div className="partner-services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                className={`partner-service-card service-colour-${index % 4}`}
                key={service.title}
              >
                <div className="partner-service-icon">
                  <Icon size={23} strokeWidth={1.6} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* THERASPACE ROOM PHOTO - AFTER SERVICES */}
      <section className="partner-room-section">
        <div className="partner-room-photo">
          <img
            src={theraspaceRoom}
            alt="The TheraSpace creative and welcoming space"
          />
          <span>A little glimpse inside TheraSpace ✿</span>
        </div>
      </section>

      {/* THEIR PHILOSOPHY */}
      <section className="partner-philosophy">
        <Quote size={29} strokeWidth={1.4} />

        <span className="eyebrow">THEIR PHILOSOPHY</span>

        <h2>
          A safe space where we connect through awareness,
          discover ourselves, and grow in our own way.
        </h2>

        <span className="philosophy-flourish">✧ ✿ ✧</span>
      </section>

      {/* THEIR APPROACH */}
      <section className="partner-approach">
        <div>
          <span className="eyebrow">THEIR APPROACH</span>
          <h2>Growth, at your own pace.</h2>
          <p>
            TheraSpace describes its approach as psychology-informed,
            evidence-informed and focused on non-clinical personal
            development and well-being.
          </p>
        </div>

        <div className="approach-decoration">
          <Flower2 size={62} strokeWidth={1} />
          <span>Explore · Express · Grow</span>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="partner-socials">
        <span className="eyebrow">A LITTLE MORE ABOUT THEM</span>
        <h2>Find TheraSpace</h2>
        <p>Explore their work and updates on social media.</p>

        <div className="partner-social-links">
          <a
            href="https://www.instagram.com/theraspace.ae/"
            target="_blank"
            rel="noreferrer"
          >
            <Sparkles size={19} />
            Instagram
            <ArrowUpRight size={16} />
          </a>

          <a
            href="https://www.tiktok.com/@theraspace.ae"
            target="_blank"
            rel="noreferrer"
          >
            <Sparkles size={19} />
            TikTok
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* PARTNER FEEDBACK */}
      <section className="partner-review">
        <div className="review-decoration">“</div>

        <span className="eyebrow">A PARTNER'S PERSPECTIVE</span>

        <h2>Words from TheraSpace</h2>

        <p className="review-placeholder">
   
         I would like to congratulate both the founders of BEYOND on developing such a thoughtful and meaningful initiative. I was particularly impressed by the philosophy behind the platform. I love how it focuses on the person beyond their illness, allowing individuals to express themselves through their interests, creativity, thoughts, and experiences.
The four main values of belonging, expression, exploration, and connection provide a wonderful foundation for the platform. 

I believe it has meaningful potential. Having previously worked with pediatric oncology patients, I recognise the importance of supporting individuals not only during their treatment but also as they navigate life beyond illness.
Sometimes, what people need is simply a space where they can feel included, express themselves freely, and be recognised for who they are rather than what they have been through.
BEYOND has the potential to become such a space.

        </p>

        <div className="review-coming">
          - Noura Al Ameri
          <Sparkles size={17} />
        </div>

        <p className="review-attribution">
          TheraSpace Lifestyle Development Consultancy
        </p>
      </section>

      {/* CLOSING */}
      <section className="partnership-bottom">
        <span className="eyebrow">BUILDING BEYOND, TOGETHER</span>
        <h2>Every meaningful connection helps us grow.</h2>
        <p>
          We look forward to learning, collaborating and making
          this little community better, one step at a time.
        </p>
        <span className="partnership-flourish">
          ✧ ♡ ✿ ♡ ✧
        </span>
      </section>

    </div>
  );
}
