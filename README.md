# Bede Bebinam (بده ببینم) 🎬

A premium movie recommendation web app powered by **Google Gemini AI** and **TMDB**. Users describe their mood in Persian, and the app returns highly personalized movie suggestions with rich details, trailers, and posters.

## Features ✨

-   **Cinematic UI**: Dark, immersive design with animated film grain, neon glows, and glassmorphism cards.
-   **Hybrid Workflow**:
    -   **Gemini AI**: Understands complex Persian prompts (e.g., "یه فیلم ترسناک که پایانش باز باشه").
    -   **TMDB API**: Fetches high-res posters, official ratings, release dates, and YouTube trailers.
-   **Animations**: Smooth staggered entry animations and modal transitions powered by **Framer Motion**.
-   **Authentication**: Google Sign-In via **Supabase Auth**.
-   **Watchlist**: Save movies to your personal list (stored in Supabase).
-   **Responsive**: Fully optimized for mobile, tablet, and desktop.

## Stack 🛠️

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **AI**: [Google Generative AI SDK](https://github.com/google/generative-ai-js)
-   **Database**: [Supabase](https://supabase.com/)
-   **Fonts**: [Vazirmatn](https://fonts.google.com/specimen/Vazirmatn) (via `next/font/google`)

## Setup 🚀

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/bede-bebinam.git
    cd bede-bebinam
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Variables**:
    Create a `.env.local` file in the root directory and add your keys:
    ```bash
    GEMINI_API_KEY=your_gemini_key
    TMDB_API_KEY=your_tmdb_key
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy easily on [Vercel](https://vercel.com/new). Remember to add the Environment Variables in the Vercel project settings.

## License

MIT
