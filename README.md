# 🎨 AI Image Gallery

A modern, responsive web application for showcasing AI-generated images with an admin panel for easy management. Built with React, Vite, and styled with a premium dark theme.

![AI Image Gallery](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?logo=vite)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🖼️ User Panel
- **Responsive Image Grid** - Beautiful masonry-style layout
- **Image Hover Effects** - Smooth animations and prompt display
- **Dark Theme** - Premium, modern design
- **Mobile Responsive** - Works perfectly on all devices

### 🔐 Admin Dashboard
- **Secure Login** - Password-protected admin access
- **Dual Upload Methods** - Upload via file or image URL
- **Image Preview** - See images before posting
- **Base64 Support** - Local images stored as base64
- **Image Management** - Delete images with confirmation
- **Success Notifications** - Visual feedback for actions

### 💾 Data Storage
- **LocalStorage** - Client-side data persistence
- **No Backend Required** - Fully static deployment
- **Session Management** - Admin login state preserved

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd AIprompt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🔑 Admin Access

### Default Credentials
- **Username:** `mj***`
- **Password:** `*********`

> ⚠️ **Important:** Change these credentials in `src/context/AppContext.jsx` before deploying to production!

### Accessing Admin Panel
1. Navigate to `/admin` or click "Admin" in the navbar
2. Enter credentials
3. Upload and manage images

## 📁 Project Structure

```
AIprompt/
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Navigation component
│   ├── context/
│   │   └── AppContext.jsx      # Global state management
│   ├── pages/
│   │   ├── AdminDashboard.jsx  # Admin panel
│   │   ├── AdminLogin.jsx      # Login page
│   │   └── UserPanel.jsx       # Public gallery
│   ├── App.jsx                 # Main app component
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🛠️ Built With

- **[React](https://react.dev/)** - UI library
- **[Vite](https://vitejs.dev/)** - Build tool and dev server
- **[React Router](https://reactrouter.com/)** - Client-side routing
- **[Lucide React](https://lucide.dev/)** - Icon library

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   npm run build
   vercel
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** via Netlify's web interface or CLI

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 Customization

### Change Admin Credentials

Edit `src/context/AppContext.jsx`:
```javascript
const ADMIN_USERNAME = 'your-username';
const ADMIN_PASSWORD = 'your-password';
```

### Modify Theme Colors

Edit CSS variables in `src/index.css`:
```css
:root {
  --primary: #6366f1;
  --primary-dark: #4f46e5;
  --bg-primary: #0a0a0f;
  /* ... more variables */
}
```

### Update Page Title

Edit `index.html`:
```html
<title>Your Custom Title</title>
```

## 🐛 Troubleshooting

### Images not showing after upload
- Clear browser cache and localStorage
- Check browser console for errors
- Ensure images are valid URLs or files

### Admin login not working
- Verify credentials in `AppContext.jsx`
- Clear sessionStorage: `sessionStorage.clear()`
- Check browser console for errors

### Build errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 18+

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

Your Name - [@yourhandle](https://twitter.com/Manohar2338)

Project Link: [https://github.com/yourusername/AIprompt](https://github.com/Manohar-mj)

## 🙏 Acknowledgments

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Lucide Icons](https://lucide.dev/)
- [Lorem Picsum](https://picsum.photos/) - For placeholder images

---

<div align="center">
  Made with ❤️ by MJ Dev
</div>
