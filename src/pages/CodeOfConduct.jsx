
import React, { useState } from "react";
import "./CodeOfConduct.css";

const sections = [
  {
    number: "01",
    title: "Our Community Values",
    subtitle: "The foundation of everything we do.",
    content: [
      {
        heading: "Belonging",
        text: "Everyone deserves to feel welcome. Treat every member with warmth, dignity and respect, regardless of their circumstances or background."
      },
      {
        heading: "Expression",
        text: "Everyone has the freedom to share their thoughts, creativity and experiences without fear of judgement."
      },
      {
        heading: "Exploration",
        text: "Encourage curiosity, cultural exchange, creativity and the discovery of new perspectives."
      },
      {
        heading: "Connection",
        text: "Build meaningful connections through empathy, encouragement and mutual understanding."
      }
    ]
  },
  {
    number: "02",
    title: "Community Guidelines",
    subtitle: "How we treat one another.",
    content: [
      {
        heading: "Be respectful",
        text: "Communicate kindly. Bullying, harassment, hate speech, discrimination, threats and deliberate humiliation are not acceptable."
      },
      {
        heading: "Respect differences",
        text: "Every person's experiences and perspectives are different. Avoid assumptions, comparisons and insensitive remarks."
      },
      {
        heading: "Encourage, don't pressure",
        text: "Offer support without forcing advice, opinions, conversations or participation on anyone."
      },
      {
        heading: "Keep the space welcoming",
        text: "Do not post sexually explicit, threatening, exploitative, violent or otherwise inappropriate material."
      },
      {
        heading: "No exploitation",
        text: "Do not use BEYOND to scam, manipulate, solicit money from, or take advantage of other members."
      }
    ]
  },
  {
    number: "03",
    title: "Privacy & Personal Boundaries",
    subtitle: "Every story deserves to be handled with care.",
    content: [
      {
        heading: "Respect personal information",
        text: "Never publish another person's real name, contact details, photographs, private messages or other identifying information without their permission."
      },
      {
        heading: "Share thoughtfully",
        text: "Think carefully before sharing personal information, photographs or experiences. Only share what you are comfortable making available to the community."
      },
      {
        heading: "Respect anonymity",
        text: "Members may use pseudonyms. Do not pressure anyone to reveal their identity, diagnosis, medical history or personal circumstances."
      },
      {
        heading: "Respect boundaries",
        text: "No member is obligated to respond to messages, share personal experiences or maintain contact outside the platform."
      },
      {
        heading: "Protect your account",
        text: "Keep your login details private and do not attempt to access another person's account."
      }
    ]
  },
  {
    number: "04",
    title: "Sharing & Content Responsibility",
    subtitle: "Making every shared space meaningful.",
    content: [
      {
        heading: "Share responsibly",
        text: "Posts, journal entries, photographs and comments should respect the dignity and safety of other members."
      },
      {
        heading: "Respect creators",
        text: "Only upload content you created or have permission to share. Credit original creators whenever appropriate."
      },
      {
        heading: "Avoid harmful information",
        text: "Do not spread misleading claims, promote dangerous activities or present unverified health information as established fact."
      },
      {
        heading: "Respect shared spaces",
        text: "Avoid spam, repeated promotional posts, impersonation and content unrelated to the purpose of the community."
      },
      {
        heading: "Remember your audience",
        text: "BEYOND is intended to be an inclusive, youth-friendly environment. Keep all shared content appropriate for a diverse community."
      }
    ]
  },
  {
    number: "05",
    title: "Health & Well-being Disclaimer",
    subtitle: "A community for connection, not clinical care.",
    content: [
      {
        heading: "Not a medical platform",
        text: "BEYOND is a social and creative community. It does not provide medical diagnosis, treatment, professional counselling or healthcare services."
      },
      {
        heading: "Personal experiences are personal",
        text: "Stories and experiences shared by members reflect individual perspectives and should not be treated as professional medical guidance."
      },
      {
        heading: "Seek qualified support",
        text: "Always consult an appropriately qualified healthcare professional regarding medical concerns, treatment decisions or changes to care."
      },
      {
        heading: "No treatment pressure",
        text: "Never pressure another member to start, stop or change treatment, medication or healthcare decisions."
      },
      {
        heading: "Emotional boundaries",
        text: "Members can offer kindness and companionship, but should not be expected to act as professional therapists or crisis-support providers."
      }
    ]
  },
  {
    number: "06",
    title: "Reporting & Accountability",
    subtitle: "Keeping our community respectful and safe.",
    content: [
      {
        heading: "Speak up",
        text: "If you encounter behaviour that goes against these guidelines, bring the concern to the BEYOND founders through the available contact channels."
      },
      {
        heading: "Review of concerns",
        text: "Reported concerns may be reviewed by the founders, who will consider the circumstances and appropriate next steps."
      },
      {
        heading: "Possible action",
        text: "Depending on the seriousness and frequency of a violation, actions may include a warning, content removal, restrictions on participation or removal from the community."
      },
      {
        heading: "No retaliation",
        text: "Members must not intimidate, threaten or target someone for raising a genuine concern."
      },
      {
        heading: "Safety first",
        text: "BEYOND is not an emergency response service. If someone is in immediate danger, contact appropriate local emergency services or a trusted adult."
      }
    ]
  },
  {
    number: "07",
    title: "Terms & Conditions",
    subtitle: "The principles governing your use of BEYOND.",
    content: [
      {
        heading: "Acceptance",
        text: "By accessing or participating in BEYOND, you agree to follow these guidelines and use the platform responsibly."
      },
      {
        heading: "Eligibility",
        text: "Users must meet the applicable age requirements and any permissions required to use the platform. Users under 18 should involve a parent or guardian where appropriate."
      },
      {
        heading: "Account responsibility",
        text: "You are responsible for the content you contribute and for keeping your account credentials secure."
      },
      {
        heading: "Content ownership",
        text: "You retain ownership of content you create. By sharing content, you give BEYOND permission to display it within the platform for its intended community purpose."
      },
      {
        heading: "Platform limitations",
        text: "BEYOND is provided as a community platform. We cannot guarantee uninterrupted availability, complete confidentiality or that every user-contributed post is accurate."
      },
      {
        heading: "Changes to these terms",
        text: "These guidelines and terms may be updated as BEYOND develops. Updated versions will be published on this page."
      },
      {
        heading: "Misuse of the platform",
        text: "Attempts to disrupt the platform, misuse accounts, access information without permission or compromise other members' safety are not permitted."
      }
    ]
  }
];

export default function CodeOfConduct() {
  const [openSections, setOpenSections] = useState(["01"]);

  const toggleSection = (number) => {
    setOpenSections((current) =>
      current.includes(number)
        ? current.filter((item) => item !== number)
        : [...current, number]
    );
  };

  return (
    <main className="conduct-page">
      <section className="conduct-hero">
        <span className="conduct-eyebrow">
          THE BEYOND COMMUNITY
        </span>

        <div className="conduct-decor conduct-decor-one">✳</div>
        <div className="conduct-decor conduct-decor-two">♡</div>

        <h1>
          A little kindness
          <br />
          goes a long way.
        </h1>

        <p className="conduct-hero-description">
          A shared promise to make BEYOND a place where
          everyone feels welcome, respected and free to be themselves.
        </p>

        <div className="conduct-hero-divider">
          <span>✦</span>
        </div>

        <p className="conduct-hero-note">
          Our Code of Conduct & Community Terms
        </p>
      </section>

      <section className="conduct-intro">
        <div className="conduct-intro-heading">
          <span className="conduct-small-label">A NOTE TO EVERY MEMBER</span>
          <h2>A place to belong, together.</h2>
        </div>

        <p>
          BEYOND is built on the belief that a person's circumstances
          should never define the size of their world.
          We bring together people with different stories, experiences
          and perspectives, creating room for belonging, expression,
          exploration and connection.
        </p>

        <p>
          To protect what makes this community special, we ask every
          member to follow a few shared principles. These aren't
          simply rules to follow. They are the values that shape
          the way we treat one another.
        </p>
      </section>

      <section className="conduct-guidelines">
        <div className="conduct-section-heading">
          <span className="conduct-small-label">OUR SHARED PRINCIPLES</span>
          <h2>The things that matter.</h2>
          <p>
            Explore each section to understand how we can make
            this community a welcoming space for everyone.
          </p>
        </div>

        <div className="conduct-accordion">
          {sections.map((section) => {
            const isOpen = openSections.includes(section.number);

            return (
              <article
                className={`conduct-card ${isOpen ? "is-open" : ""}`}
                key={section.number}
              >
                <button
                  className="conduct-card-trigger"
                  onClick={() => toggleSection(section.number)}
                  aria-expanded={isOpen}
                  type="button"
                >
                  <span className="conduct-number">
                    {section.number}
                  </span>

                  <span className="conduct-card-title">
                    <strong>{section.title}</strong>
                    <small>{section.subtitle}</small>
                  </span>

                  <span className="conduct-chevron">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="conduct-card-content">
                    {section.content.map((item, index) => (
                      <div
                        className="conduct-rule"
                        key={index}
                      >
                        <span className="conduct-rule-dot">✦</span>
                        <div>
                          <h4>{item.heading}</h4>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="conduct-promise">
        <span className="conduct-promise-heart">♡</span>
        <span className="conduct-small-label">OUR PROMISE TO EACH OTHER</span>

        <h2>
          Different stories.
          <br />
          One shared space.
        </h2>

        <p>
          Let's make room for kindness, celebrate one another's
          journeys and remember that behind every profile is
          a person deserving of respect.
        </p>

        <span className="conduct-promise-signature">
          With care, The BEYOND Team
        </span>
      </section>

      <footer className="conduct-footer">
        <p>
          By participating in BEYOND, you acknowledge that you
          have read and agree to respect our community guidelines
          and terms of use.
        </p>
        <span>BEYOND · A PLACE TO BELONG</span>
      </footer>
    </main>
  );
}
