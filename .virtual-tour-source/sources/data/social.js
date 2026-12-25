// Imported from the local portfolio with scripts/import-portfolio.mjs.
function resumeUrl() {
    try {
        const code = localStorage.getItem('portfolio-language')
        if (['ar', 'fr', 'zh-CN', 'ru', 'de', 'nl', 'es', 'it', 'pt'].includes(code)) {
            return new URL('/resumes/resume-' + code + '.pdf', location.origin).href
        }
    } catch {}
    return 'portfolio/resume.pdf'
}

export default [
    {
        "name": "GitHub",
        "url": "https://github.com/v0ttrix",
        "align": "right"
    },
    {
        "name": "LinkedIn",
        "url": "https://ca.linkedin.com/in/jaden-mardini",
        "align": "right"
    },
    {
        "name": "Email",
        "url": "mailto:jaden.mardini@proton.me",
        "align": "left"
    },
    {
        "name": "Résumé",
        "url": resumeUrl(),
        "align": "left"
    }
]
