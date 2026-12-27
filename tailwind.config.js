module.exports = {
    content: [
        './index.html',
        './404.html',
        './bio.html',
        './js/app.js'
    ],
    future: {
        hoverOnlyWhenSupported: true
    },
    theme: {
        extend: {
            fontFamily: {
                display: ['"Kanit"', 'sans-serif'],
                sans: ['"Manrope"', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace']
            }
        }
    }
};
