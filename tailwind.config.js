module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: { sans: ['Cairo', 'system-ui', 'sans-serif'] },
      fontSize: {
        xs: ['0.75rem', '1.25rem'],
        sm: ['0.875rem', '1.5rem'],
        base: ['1rem', '1.8rem'],
        lg: ['1.125rem', '1.9rem'],
        xl: ['1.25rem', '2rem'],
        '2xl': ['1.5rem', '2.2rem'],
        '3xl': ['1.875rem', '2.6rem'],
        '4xl': ['2.25rem', '3.1rem'],
        '5xl': ['3rem', '4rem'],
        '6xl': ['3.75rem', '4.6rem']
      },
      colors: {
        ink: { 50:'#eef2ff',100:'#e0e7ff',200:'#c7d2fe',300:'#a5b4fc',400:'#818cf8',500:'#6366f1',600:'#4f46e5',700:'#4338ca',800:'#3730a3',900:'#312e81' },
        sun: { 300:'#fcd34d',400:'#fbbf24',500:'#f59e0b',600:'#d97706' }
      }
    }
  },
  plugins: []
}
