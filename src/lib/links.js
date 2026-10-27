// Destinations for the page's buttons and footer links
export const links = {
  clarity:         'https://clarity-zakat.vercel.app/',
  scholarLectures: 'https://scholar-lectures.vercel.app/',
  // Figma prototype for now — swap for the live preview when it's ready
  islamicly:       'https://www.figma.com/proto/6n18GZvoJGU8DbyrpbX43M/Islamicly-Drafts?node-id=6495-3146&t=zpIPWzOQTSoRefqU-0&scaling=min-zoom&content-scaling=fixed&page-id=6015%3A87&starting-point-node-id=6493%3A2832',
  email:           'mailto:lanternsoftwarev1@gmail.com',
  linkedin:        'https://www.linkedin.com/company/lanternsoftware/',
  designer:        'https://www.linkedin.com/in/rafi-ali-design/',
}

// Links to other sites open in a new tab so visitors keep their place here
export const external = href => /^https?:\/\//.test(href)
  ? { target: '_blank', rel: 'noopener noreferrer' }
  : {}
