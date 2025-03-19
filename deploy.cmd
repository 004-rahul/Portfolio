@echo off
echo Installing Vercel CLI...
npm install -g vercel

echo Building the project...
npm run build

echo Deploying to Vercel...
vercel

echo Deployment complete! Check the URL above to access your portfolio. 