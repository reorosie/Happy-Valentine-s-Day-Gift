# Complete Step-by-Step Guide to Run Your Valentine's Website Locally

## Step 1: Install Node.js

1. Go to **https://nodejs.org/**
2. Download the **LTS version** (recommended for most users)
3. Run the installer
4. Click "Next" through all the steps (keep default settings)
5. Click "Install" and wait for it to finish
6. **Verify installation**: Open Command Prompt (Windows) or Terminal (Mac) and type:
   ```
   node --version
   ```
   You should see a version number like `v20.x.x`

## Step 2: Install VS Code

1. Go to **https://code.visualstudio.com/**
2. Download VS Code for your operating system
3. Run the installer
4. Click "Next" through all steps
5. **Important**: Check the box "Add to PATH" during installation
6. Click "Install"

## Step 3: Install VS Code Extensions (Optional but Helpful)

1. Open VS Code
2. Click the **Extensions icon** on the left sidebar (or press `Ctrl+Shift+X` on Windows, `Cmd+Shift+X` on Mac)
3. Search and install these extensions:
   - **ES7+ React/Redux/React-Native snippets**
   - **Tailwind CSS IntelliSense**
   - **Prettier - Code formatter**

## Step 4: Download Your Project Files

1. In Figma Make, find the **download/export button** to get your project files as a ZIP
2. Extract the ZIP file to a folder on your computer (e.g., `Documents/valentine-website`)

## Step 5: Open Project in VS Code

1. Open VS Code
2. Click **File** → **Open Folder**
3. Select the folder where you extracted your project
4. Click "Select Folder"

## Step 6: Install Project Dependencies

1. In VS Code, open the **Terminal**: 
   - Click **Terminal** → **New Terminal** (or press `` Ctrl+` ``)
2. Type this command and press Enter:
   ```
   npm install
   ```
3. Wait for all packages to install (this may take 2-5 minutes)

## Step 7: Run Your Website (Development Mode)

1. In the same Terminal, type:
   ```
   npm run dev
   ```
2. You should see a message like:
   ```
   Local: http://localhost:5173/
   ```
3. **Hold Ctrl (or Cmd on Mac) and click the link**, or copy it into your browser

## Step 8: View Your Website! 🎉

Your Valentine's website should now open in your browser at `http://localhost:5173/`

---

## Building for Production (Creating the `dist` folder)

When you're ready to deploy your website or share the final files:

1. In the Terminal, type:
   ```
   npm run build
   ```
2. Wait for the build to complete (usually 10-30 seconds)
3. You'll see a new **`dist`** folder in your project
4. This `dist` folder contains all the optimized files ready to upload to a web host

### What's in the `dist` folder?

- **index.html** - Your main HTML file
- **assets/** - All your CSS, JavaScript, and images (optimized and minified)

### How to deploy the `dist` folder:

You can upload the entire `dist` folder to:
- **Netlify** (free, easy drag-and-drop: https://netlify.com)
- **Vercel** (free, great for React: https://vercel.com)
- **GitHub Pages** (free, requires GitHub account)
- Any web hosting service (cPanel, FTP, etc.)

### To preview the production build locally:

```
npm run preview
```

This will show you exactly how the website will look when deployed.

---

## Troubleshooting

**If "npm: command not found":**
- Restart your computer after installing Node.js
- Make sure Node.js installed correctly (Step 1)

**If the website doesn't load:**
- Make sure no other program is using port 5173
- Try closing VS Code and reopening it
- Run `npm install` again

**If you see errors about missing packages:**
- Delete the `node_modules` folder
- Run `npm install` again

**If build fails:**
- Make sure all files are saved
- Check the Terminal for specific error messages
- Try deleting `node_modules` and `dist` folders, then run `npm install` again

---

## Quick Reference Commands

| Command | What it does |
|---------|-------------|
| `npm install` | Install all dependencies (do this first!) |
| `npm run dev` | Start development server |
| `npm run build` | Build production files to `dist` folder |
| `npm run preview` | Preview the production build locally |

---

## To Stop the Development Server

Press **Ctrl+C** in the Terminal where it's running

## To Run It Again Later

1. Open VS Code
2. Open your project folder
3. Open Terminal
4. Type `npm run dev` (for development) or `npm run build` (for production)

---

That's it! Enjoy your romantic Valentine's website! 💙💕
