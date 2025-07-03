/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/layouts/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
    './src/utils/**/*.{js,ts,jsx,tsx,mdx}',
    './src/ui/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    borderWidth: {
      // Notice we do NOT define "2px" (border-2) here, so Tailwind won't generate it
      DEFAULT: '2px',
      0: '0px',
      4: '4px',
      8: '8px',
    },

    extend: {
      screens: {
        xs: '424px',
      },
      animation: {
        bell: 'bell 0.4s ease-in-out infinite',
      },
      keyframes: {
        bell: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(10deg)' },
          '75%': { transform: 'rotate(-10deg)' },
        },
      },

      zIndex: {
        load_box: 'var(--load_box-z-index)',
        notif: 'var(--notif-z-index)',
        modal: 'var(--modal-z-index)',
        tooltip: 'var(--tooltip-z-index)',
        header: 'var(--header-z-index)',
      },
      width: {
        menu: 'var(--menu-width)',
        small_menu: 'var(--small_menu-width)',
        adn_content: 'var(--adn_content-width)',
        adn_small_content: 'var(--adn_small_content-width)',
      },
      height: {
        header: 'var(--header-height)',
        home_top: 'calc(100vh - var(--header-height))',
        profile_body_box: 'calc(100vh - 82px)',
        notification: 'calc(100vh - 138px)',
      },
      minHeight: {
        content: 'calc(100vh - var(--header-height))',
      },
      fontFamily: {
        sans: ['Golos Text', 'sans-serif'],
        second: ['Montserrat', 'sans'],
      },
      spacing: {
        4.5: '1.125rem', // 18px = 1.125rem
      },
      /* left, top, right, bottom */
      inset: {
        menu: 'var(--menu-width)',
        small_menu: 'var(--small_menu-width)',
      },
      colors: {
        primary: '#6c30ed',
        dark: 'var(--dark-color)',
        grey: 'var(--grey-color)',
        dark_grey: 'var(--dark-grey-color)',
        light_grey: 'var(--light-grey-color)',
        main_orange: 'var(--main-orange)',
      },
      boxShadow: {
        tooltip: '0 0 10px 10px rgba(0, 0, 0, 0.06)',
        sidebar: '0 1px 6px rgba(0, 0, 0, 0.2)',
        footer: '0 1px 8px rgba(0, 0, 0, 0.2)',
        top: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)', // top shadow
        top_md: '0 -6px 10px -2px rgba(0, 0, 0, 0.15)', // stronger
      },
      dropShadow: {
        tbl_left: '-2.8px 0 1px rgba(0, 0, 0, 0.1)',
        tbl_right: '2.8px 0 1px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        4.5: '1.125rem', // 18px = 1.125rem
      },
      borderColor: {
        DEFAULT: 'var(--light-grey-color)',
      },
    },
  },
  plugins: [],
};
