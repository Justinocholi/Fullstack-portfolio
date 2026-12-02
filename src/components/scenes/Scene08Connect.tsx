import { Link } from 'react-router-dom'
import { Mail, FileText, FlaskConical, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'
import { CopyEmailButton } from '../ui/CopyEmailButton'
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
  YoutubeIcon,
  WhatsappIcon
} from '../icons/BrandIcons'

export default function Scene08Connect() {
  return (
    <section id="scene-08" className="scene-section scene-connect scene-anchor">
      <div className="scene-container connect-inner">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          <span className="eyebrow-dot" /> 08 / Let&apos;s Connect
        </p>

        <h2 className="connect-headline">
          Have Something Interesting in <span className="serif-italic">Mind?</span>
        </h2>

        <p style={{ fontSize: 'var(--text-xl)', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
          Let&apos;s build something meaningful.
        </p>

        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: '52ch', margin: '0 auto' }}>
          {profile.availability} — based in {profile.location}, collaborating globally.
        </p>

        <div className="connect-actions">
          <a href={`mailto:${profile.contact.email}`} className="btn-arch btn-arch-primary">
            <Mail size={16} /> Start a Conversation
          </a>

          <a
            href={`https://wa.me/${profile.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-arch btn-arch-ghost"
          >
            <WhatsappIcon size={16} /> WhatsApp
          </a>

          <CopyEmailButton email={profile.contact.email} />
        </div>

        <div className="connect-socials" aria-label="Verified social and professional profiles">
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-social-link"
          >
            <LinkedinIcon size={15} /> LinkedIn <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-social-link"
          >
            <GithubIcon size={15} /> GitHub <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.contact.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-social-link"
          >
            <TwitterIcon size={15} /> X / @MunchildAbaga <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-social-link"
          >
            <InstagramIcon size={15} /> Instagram <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.contact.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-social-link"
          >
            <YoutubeIcon size={15} /> YouTube <ArrowUpRight size={13} />
          </a>
        </div>

        <div
          style={{
            marginTop: '2.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-hairline)',
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <Link to="/cv" className="btn-arch btn-arch-ghost">
            <FileText size={15} /> View Full CV
          </Link>
          <Link to="/lab" className="btn-arch btn-arch-ghost">
            <FlaskConical size={15} /> Audio &amp; Media Lab
          </Link>
        </div>
      </div>
    </section>
  )
}
