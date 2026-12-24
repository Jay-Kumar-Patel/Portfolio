// Your details. Links left empty are hidden on the site.
export const site = {
  name: 'Jay Patel',
  intro:
    'I’m a software engineer. I build secure, reliable and scalable platforms using cloud architecture, automation and good system design.',
  links: {
    LinkedIn: 'https://www.linkedin.com/in/jaykumarpatel411/',
    Résumé: '', // e.g. '/resume.pdf' (file goes in public/)
    Email: 'mailto:jaykumarpatel111296@gmail.com',
  },
};

export const links = Object.entries(site.links).filter(([, url]) => url);

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
