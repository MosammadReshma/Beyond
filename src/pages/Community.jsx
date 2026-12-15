
import { useLocation, Link } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import '../App.css';

function Community() {
  const location = useLocation();
  const profile = location.state?.profile;

  return (
    <main className="community-entry">
      <div className="entry-paper">
        <span className="entry-flower">✿</span>
        <span className="eyebrow">A NEW LITTLE CHAPTER</span>

        <h1>
          Welcome to Beyond,
          <span>{profile?.pseudonym || 'friend'}.</span>
        </h1>

        {profile?.photo && (
          <img
            className="entry-avatar"
            src={profile.photo}
            alt="Your profile"
          />
        )}

        <p>
          Your little space is waiting. We're so glad you've found your way here.
        </p>

        <div className="entry-message">
          <Heart size={20} />
          <span>There's room for every part of you here.</span>
        </div>

        <p className="handwritten">And this is only the beginning...</p>

        <Link to="/" className="primary-button">
          Back to Beyond <Sparkles size={16} />
        </Link>

        <p className="entry-small">
          Your community dashboard will be built in our next step.
        </p>
      </div>
    </main>
  );
}

export default Community;
