import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
  YoutubeIcon
} from './icons/BrandIcons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">{profile.name}</span>
          <p className="footer-tagline">{profile.role}</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/">Story</Link>
          <a href="/#scene-03">Builder</a>
          <a href="/#scene-06">Creative Studio</a>
          <Link to="/lab">Lab &amp; Media</Link>
          <Link to="/cv">Curriculum Vitae</Link>
          <Link to="/style-tile">Design Board</Link>
        </nav>

        <div className="footer-social" aria-label="Social media links">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GithubIcon size={17} />
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedinIcon size={17} />
          </a>
          <a href={profile.contact.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
            <TwitterIcon size={17} />
          </a>
          <a href={profile.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon size={17} />
          </a>
          <a href={profile.contact.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <YoutubeIcon size={17} />
          </a>
        </div>

        <div className="footer-meta">
          <span>
            &copy; {new Date().getFullYear()} {profile.name} — {profile.location}
          </span>
          <span>Founder · CTO · Creative Technologist</span>
        </div>
      </div>
    </footer>
  )
}
