🧩 AppHub – Modern App Store Dashboard
📖 Description

AppHub is a fully responsive, dynamic web application that mimics an app store experience.
It allows users to explore various apps, view their details, install or uninstall them (with localStorage integration), and analyze app ratings through visual charts.
The application is designed using React and Recharts, emphasizing clean UI, efficient state management, and smooth navigation.

🌐 Live Demo

🔗 View Deployed Site

(Replace this link with your real deployment URL on Vercel, Netlify, or Cloudflare)

🛠️ Technologies Used

React.js (Vite) – Frontend framework

React Router DOM – Navigation & routing

Recharts – Data visualization (rating chart)

Tailwind CSS – Responsive styling

React Hot Toast – Toast notifications

LocalStorage API – Store installed app data

JavaScript (ES6+) – Core logic

Vercel / Netlify / Cloudflare – Deployment

📁 Project Structure
src/
├── assets/ # Images & logos
├── components/ # Reusable components (Header, Footer, AppCard, etc.)
├── pages/ # All route pages (Home, AllApps, AppDetails, Installation, Error)
├── data/ # JSON app data
├── hooks/ # Custom hooks (data fetching, localStorage handling)
├── App.jsx # Main component with routes
├── main.jsx # App entry point
└── index.css # Global styles

💡 Key Features
🏠 Home Page

Attractive banner section with “App Store” & “Play Store” buttons.

States section showing dynamic statistics.

Top Apps section displaying 8 apps (clickable cards).

“Show All” button redirects to All Apps page.

📱 All Apps Page

Title & subtitle section with search bar.

Live search — filters apps as you type (case-insensitive).

Displays “No App Found” message when no match.

Sort dropdown for downloads (High–Low / Low–High).

Each card shows image, title, downloads, and rating.

📊 App Details Page

App image and full details (title, size, downloads, reviews, rating).

Install button:

Changes to “Installed” after click.

Saves app data in localStorage.

Shows success toast.

Rating chart built with Recharts for visual analytics.

Description section with detailed info.

💾 My Installation Page

Displays all installed apps (from localStorage).

Uninstall button removes from UI and localStorage.

Success toast confirmation.

Sorting feature for downloads.

⚠️ Error Page & Loading

Custom 404 Error Page for invalid routes.

Loading animations during:

Page navigation

Searching

Displays relevant “App Not Found” message when applicable.

💽 LocalStorage Integration

Stores installed app data locally.

Prevents duplicate installations.

Persists data even after reload.

Allows uninstall functionality directly from UI.

🔧 Developer Features

Minimum 5 meaningful commits.

Code structured and modular.

Fully responsive for all screen sizes.

Clean and professional design inspired by Figma.

Deployed with 404-safe routing (supports refresh on any route).

🚀 Deployment

Deployed on Vercel (or Cloudflare / Netlify).
Supports direct route access (no 404 error).
All pages and navigation work seamlessly.

🧱 Installation & Setup

# Clone the repository

git clone https://github.com/your-username/apphub.git

# Navigate to project folder

cd apphub

# Install dependencies

npm install

# Run locally

npm run dev

# Build for production

npm run build

# Deploy (to Vercel / Netlify / Cloudflare)

✨ Contributing

Contributions are welcome!
Click the “Contribute on GitHub” button in the app header or visit:
👉 Your GitHub Profile

📸 Preview

(Add screenshots or demo gifs of your website here if available)

📄 License

This project is open-source and available under the MIT License.
