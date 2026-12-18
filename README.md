# Aetheria Jelly

An interactive portfolio study built with Next.js, React and Three.js. The star responds to dragging and role changes. The workspace story and file approval are simulations. No accounts, credentials, APIs or database are required.

## Local preview

Use Node.js 22 or 24. Run `npm ci` and `npm run dev`, then open http://localhost:3000.

## Deploy to Vercel

Import this folder as its own project. Use the Next.js preset and the build command `npm run build`. The script uses Webpack for the jelly workers. Leave the output directory on automatic. No environment variables are needed.

For a static host, run `npm run build` and serve the generated `out` directory over HTTP.

## Credit

Visual inspiration from [7frames_aryan](https://www.instagram.com/7frames_aryan/).
