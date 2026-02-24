/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx,vue}", // Adjust based on your framework
    "./public/**/*.html",
    "./*.{html,js}", // Include root HTML files
    // Add any other file paths where you use Tailwind classes
  ],
  theme: {
    extend: {
      // Add custom theme extensions here
      colors: {
        'custom-blue': '#1d4ed8',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    // Add plugins here if needed
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/typography'),
  ],
}