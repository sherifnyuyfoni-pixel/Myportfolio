import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer({ settings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-secondary border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-lg font-bold text-text-primary">
            <span className="text-accent-cyan">Ss</span>N
          </span>
          <p className="text-text-secondary text-sm mt-1">
            {settings?.footer_text || `© ${year} Shiyka Sherifadine Nyuyfoni. All rights reserved.`}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {settings?.github_url && (
            <a href={settings.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="text-text-secondary hover:text-accent-cyan transition-colors duration-200">
              <Github size={20} />
            </a>
          )}
          {settings?.linkedin_url && (
            <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="text-text-secondary hover:text-accent-cyan transition-colors duration-200">
              <Linkedin size={20} />
            </a>
          )}
          {settings?.twitter_url && (
            <a href={settings.twitter_url} target="_blank" rel="noopener noreferrer" aria-label="Twitter"
              className="text-text-secondary hover:text-accent-cyan transition-colors duration-200">
              <Twitter size={20} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
