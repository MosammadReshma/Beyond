import { Handshake, Heart, Sparkles, ArrowUpRight } from "lucide-react";
import "./Partnership.css";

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

        <div className="partner-icon">
          <Handshake size={34} strokeWidth={1.5} />
        </div>

        <h2>TerraSpace Development Consultancy</h2>

        <p className="partner-intro">
          We are happy to welcome TerraSpace Development Consultancy
          as a partner of Beyond.
        </p>

        <div className="partner-divider" />

        <div className="partner-story">
          <h3>A little about our collaboration</h3>
          <p>
            Beyond is built on the belief that connection, creativity
            and belonging should have room to grow. Partnerships help
            us learn, improve and reach towards that vision.
          </p>
          <p>
            We are grateful to TerraSpace Development Consultancy
            for supporting our journey and taking the time to review
            our platform.
          </p>
        </div>

        <div className="partner-thankyou">
          <Heart size={19} />
          <span>Here's to meaningful ideas and growing together.</span>
        </div>
      </section>

      <section className="partner-review">
        <div className="review-decoration">“</div>

        <span className="eyebrow">A PARTNER'S PERSPECTIVE</span>

        <h2>Words from TerraSpace</h2>

        <p className="review-placeholder">
          Our partner's review will be featured here once we receive
          their feedback.
        </p>

        <div className="review-coming">
          <Sparkles size={17} />
          Partner feedback coming soon
        </div>

        <p className="review-attribution">
          TerraSpace Development Consultancy
        </p>
      </section>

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