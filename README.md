# Sleek Portfolio

A modern, responsive portfolio website built with Next.js, featuring sleek animations and a beautiful design.

## Features

- **Modern UI:** Clean, minimalist design with sleek animations
- **Responsive:** Looks great on all devices - mobile, tablet, and desktop
- **Interactive Elements:** Engaging user experience with hover effects and animations
- **Optimized for Speed:** Fast loading times and optimized performance
- **Easy to Customize:** Simple structure makes it easy to add your own content

## Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State Management:** React Context API
- **API Routes:** Next.js API routes

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

The project follows an MVC (Model-View-Controller) structure:

- **Models:** `/models` - Data structures and interfaces
- **Views:** `/components` - UI components
- **Controllers:** `/controllers` - Business logic
- **Public:** `/public` - Static assets
- **Styles:** `/styles` - Global styles
- **App:** `/app` - Next.js app directory

## How to Customize

1. Update the resume data in `controllers/resumeController.ts`
2. Replace the profile image in the Hero component
3. Customize colors in `tailwind.config.ts` and `styles/globals.css`
4. Update social links in the Navbar component

## Deploying to Vercel

This portfolio is optimized for deployment on Vercel. Follow these steps to deploy:

1. Create a Vercel account at [vercel.com](https://vercel.com)
2. Install the Vercel CLI: `npm install -g vercel`
3. Run `vercel login` and follow the prompts to log in
4. From the project directory, run `vercel` to deploy

Alternatively, you can deploy directly through the Vercel dashboard:

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel will detect Next.js automatically
5. Click "Deploy"

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## License

This project is licensed under the MIT License - see the LICENSE file for details. 