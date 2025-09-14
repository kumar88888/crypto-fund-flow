import React from 'react';

// Replace with your actual username and links
const TWITTER_USERNAME = "Godzilla";
const TWITTER_LINK = `https://twitter.com/${"kuswanth_"}`;
const GITHUB_LINK = `https://github.com/${"kumar88888"}`;

const DISCORD_LINK = "god0zilla";

const Footer = () => {
  return (
    <footer className="max-w-2xl mx-auto mt-8 mb-4">
      <div className="glass-card px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a href={TWITTER_LINK} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Follow on Twitter">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
           <a href={GITHUB_LINK} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Follow on GitHub">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.839 9.492.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.942.359.308.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
            </svg>
          </a>
          <a href={DISCORD_LINK} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Join Discord">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.28,3.43a20.14,20.14,0,0,0-4.47-1.3,19.83,19.83,0,0,0-1.2.83,18.06,18.06,0,0,0-6,8.44,17.13,17.13,0,0,0-1.28-2.58A20.4,20.4,0,0,0,3.72,2.13a20.14,20.14,0,0,0-4.47,1.3A20,20,0,0,0,1.52,19.66a18.33,18.33,0,0,0,5.43,2.2,16.5,16.5,0,0,0,1.2-.8,14.07,14.07,0,0,0,1-1.45,15.4,15.4,0,0,0-1.84-1,15.75,15.75,0,0,1-3.23-2,16.13,16.13,0,0,1,.43,3.45,17.41,17.41,0,0,0,3.63,1.36,15.3,15.3,0,0,0,5,0,17.41,17.41,0,0,0,3.63-1.36,16.13,16.13,0,0,1,.43-3.45,15.75,15.75,0,0,1-3.23,2,15.4,15.4,0,0,0-1.84,1,14.07,14.07,0,0,0,1,1.45,16.5,16.5,0,0,0,1.2.8,18.33,18.33,0,0,0,5.43-2.2A20,20,0,0,0,20.28,3.43ZM8.43,13.8a2,2,0,1,1,2-2A2,2,0,0,1,8.43,13.8Zm7.14,0a2,2,0,1,1,2-2A2,2,0,0,1,15.57,13.8Z" />
            </svg>
          </a>
        </div>
        <p className="text-sm text-gray-500 text-center sm:text-right">
          Built with ❤️ by <a href={TWITTER_LINK} target="_blank" rel="noopener noreferrer" className="font-semibold text-gray-400 hover:text-white transition-colors">{TWITTER_USERNAME}</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;