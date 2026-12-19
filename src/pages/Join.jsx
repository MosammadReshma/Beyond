import { supabase } from "../lib/supabase";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Heart,
  Sparkles,
  Check,
} from 'lucide-react';
import '../App.css';

const interestOptions = [
  { emoji: '🎨', name: 'Art & Drawing' },
  { emoji: '📚', name: 'Reading' },
  { emoji: '🎵', name: 'Music' },
  { emoji: '📸', name: 'Photography' },
  { emoji: '✍️', name: 'Writing' },
  { emoji: '🌍', name: 'Travel & Culture' },
  { emoji: '🌱', name: 'Nature' },
  { emoji: '🎬', name: 'Movies & Shows' },
  { emoji: '🧶', name: 'Crafts & DIY' },
  { emoji: '🍳', name: 'Cooking & Baking' },
  { emoji: '🎮', name: 'Games' },
  { emoji: '💻', name: 'Technology' },
  { emoji: '🐾', name: 'Animals' },
  { emoji: '🌌', name: 'Space & Science' },
  { emoji: '💃', name: 'Dance' },
  { emoji: '🌸', name: 'Fashion & Style' },
];

const purposeOptions = [
  { emoji: '🤍', name: 'To feel part of a community' },
  { emoji: '💬', name: 'To meet people and make connections' },
  { emoji: '🎨', name: 'To share my creativity and talents' },
  { emoji: '🌱', name: 'To discover new interests' },
  { emoji: '📖', name: 'To share stories and experiences' },
  { emoji: '🌍', name: 'To explore places and cultures' },
  { emoji: '✨', name: 'To find inspiration and motivation' },
  { emoji: '🫶', name: 'To give and receive encouragement' },
  { emoji: '☁️', name: 'To have a space where I can be myself' },
  { emoji: '🌷', name: 'Just to explore and see what I find' },
];

function Join() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [pseudonym, setPseudonym] = useState('');
  const [bio, setBio] = useState('');
  const [photo, setPhoto] = useState('');
  const [interests, setInterests] = useState([]);
  const [otherInterest, setOtherInterest] = useState('');
  const [purposes, setPurposes] = useState([]);
  const [otherPurpose, setOtherPurpose] = useState('');
  const [error, setError] = useState('');

  const toggleChoice = (value, list, setter) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const handlePhoto = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Please choose an image smaller than 5 MB.');
      return;
    }

    setError('');
    setPhoto(URL.createObjectURL(file));
  };

  const nextStep = () => {
    if (step === 1 && !pseudonym.trim()) {
      setError('Please choose a pseudonym before continuing.');
      return;
    }

    setError('');
    setStep((current) => Math.min(current + 1, 3));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const previousStep = () => {
    setError('');
    setStep((current) => Math.max(current - 1, 1));
  };


const finishJoining = async () => {
  setError("");

  try {
    const profile = {
      pseudonym: pseudonym.trim(),
      bio: bio.trim(),
      photo,
      interests: [
        ...interests,
        ...(otherInterest.trim() ? [otherInterest.trim()] : []),
      ],
      purposes: [
        ...purposes,
        ...(otherPurpose.trim() ? [otherPurpose.trim()] : []),
      ],
    };

    // Save the profile before authentication starts
    sessionStorage.setItem("beyondProfile", JSON.stringify(profile));

    const { error: authError } =
      await supabase.auth.signInAnonymously();

    if (authError) {
      console.error("Sign-in error:", authError);
      sessionStorage.removeItem("beyondProfile");
      setError("We could not create your account. Please try again.");
      return;
    }

    const { data: updatedUser, error: profileError } =
  await supabase.auth.updateUser({
    data: {
      pseudonym: profile.pseudonym,
      bio: profile.bio,
    },
  });

if (profileError) {
  console.error("Profile save error:", profileError);
  throw profileError;
}

console.log(
  "Saved Beyond pseudonym:",
  updatedUser.user.user_metadata.pseudonym
);

console.log(
  "Saved Beyond pseudonym:",
  updatedUser.user.user_metadata.pseudonym
);

    navigate("/community", { state: { profile } });
  } catch (err) {
    console.error("Joining error:", err);
    setError("Something went wrong. Please try again.");
  }
};


  return (
    <main className="join-page">
      <header className="join-header">
        <button className="join-brand" onClick={() => navigate('/')}>
          <span>✿</span> beyond
        </button>

        <p className="join-header-note">
          A little space to belong <span>♡</span>
        </p>
      </header>

      <div className="join-main">
        <div className="join-intro">
          <span className="eyebrow">YOUR BEYOND JOURNEY BEGINS</span>
          <h1>Let's get to know <span>you.</span></h1>
          <p>
            No pressure, no perfect answers. Just a few little things
            to help us make your space feel like yours.
          </p>
        </div>

        <div className="join-progress">
          {[1, 2, 3].map((number) => (
            <div className="progress-step" key={number}>
              <div className={`progress-circle ${step >= number ? 'active' : ''}`}>
                {step > number ? <Check size={17} /> : number}
              </div>
              <span className={step === number ? 'current-label' : ''}>
                {number === 1 ? 'About you' : number === 2 ? 'Your interests' : 'Your reason'}
              </span>
            </div>
          ))}
        </div>

        <section className="join-card">
          {step === 1 && (
            <div className="step-content">
              <div className="step-heading">
                <span className="step-doodle">♡</span>
                <span className="eyebrow">STEP ONE · THE INTRODUCTION</span>
                <h2>A little about you</h2>
                <p>What would you like us to call you?</p>
              </div>

              <div className="photo-upload-area">
                <label className="photo-upload" htmlFor="profile-photo">
                  {photo ? (
                    <img src={photo} alt="Your chosen profile" />
                  ) : (
                    <>
                      <Camera size={27} />
                      <span>+</span>
                    </>
                  )}
                </label>

                <input
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhoto}
                  hidden
                />

                <div>
                  <label htmlFor="profile-photo" className="upload-link">
                    Add a profile picture
                  </label>
                  <p>Choose a picture that feels like you.</p>
                  <p className="small-note">Optional · Maximum 5 MB</p>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="pseudonym">Your pseudonym <span>*</span></label>
                <input
                  id="pseudonym"
                  type="text"
                  placeholder="What should we call you?"
                  value={pseudonym}
                  maxLength={30}
                  onChange={(e) => setPseudonym(e.target.value)}
                />
                <p className="field-hint">
                  You can use a nickname instead of your real name.
                </p>
              </div>

              <div className="form-field">
                <label htmlFor="bio">A little bio about yourself</label>
                <textarea
                  id="bio"
                  placeholder="A few words about who you are, what you love, or anything you'd like to share..."
                  value={bio}
                  maxLength={180}
                  rows={4}
                  onChange={(e) => setBio(e.target.value)}
                />
                <p className="field-hint">{bio.length}/180 characters</p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <div className="step-heading">
                <span className="step-doodle">✿</span>
                <span className="eyebrow">STEP TWO · THE LITTLE THINGS</span>
                <h2>What do you love?</h2>
                <p>
                  Pick anything that catches your eye. Choose as many as
                  you like — there are no limits!
                </p>
              </div>

              <div className="choice-grid">
                {interestOptions.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`choice-chip ${interests.includes(item.name) ? 'selected' : ''}`}
                    onClick={() => toggleChoice(item.name, interests, setInterests)}
                  >
                    <span>{item.emoji}</span>
                    {item.name}
                    {interests.includes(item.name) && <Check size={15} />}
                  </button>
                ))}
              </div>

              <div className="other-field">
                <label htmlFor="other-interest">Have another interest?</label>
                <input
                  id="other-interest"
                  type="text"
                  placeholder="Tell us about it..."
                  value={otherInterest}
                  onChange={(e) => setOtherInterest(e.target.value)}
                  maxLength={70}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="step-content">
              <div className="step-heading">
                <span className="step-doodle">✧</span>
                <span className="eyebrow">STEP THREE · YOUR JOURNEY</span>
                <h2>What brings you here?</h2>
                <p>
                  Everyone has their own reason for finding Beyond.
                  What are you hoping to discover here?
                </p>
              </div>

              <div className="purpose-list">
                {purposeOptions.map((item) => (
                  <button
                    type="button"
                    key={item.name}
                    className={`purpose-choice ${purposes.includes(item.name) ? 'selected' : ''}`}
                    onClick={() => toggleChoice(item.name, purposes, setPurposes)}
                  >
                    <span className="purpose-emoji">{item.emoji}</span>
                    <span>{item.name}</span>
                    <span className="choice-check">
                      {purposes.includes(item.name) && <Check size={15} />}
                    </span>
                  </button>
                ))}
              </div>

              <div className="other-field">
                <label htmlFor="other-purpose">Something else on your mind?</label>
                <input
                  id="other-purpose"
                  type="text"
                  placeholder="You can tell us in your own words..."
                  value={otherPurpose}
                  onChange={(e) => setOtherPurpose(e.target.value)}
                  maxLength={100}
                />
              </div>
            </div>
          )}

          {error && <p className="join-error">{error}</p>}

          <div className="join-card-footer">
            {step > 1 ? (
              <button className="back-button" onClick={previousStep}>
                <ArrowLeft size={17} /> Back
              </button>
            ) : (
              <span className="optional-note">Take your time ♡</span>
            )}

            {step < 3 ? (
              <button className="next-button" onClick={nextStep}>
                Next <ArrowRight size={17} />
              </button>
            ) : (
              <button className="next-button" onClick={finishJoining}>
                Enter Beyond <Heart size={17} />
              </button>
            )}
          </div>
        </section>

        <p className="join-bottom-note">
          <Sparkles size={15} /> Your space, your pace, your Beyond.
        </p>
      </div>

      <footer className="join-footer">
        Made with care, for everyone who finds their way here. ♡
      </footer>
    </main>
  );
}

export default Join;
