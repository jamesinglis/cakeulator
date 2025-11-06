# 🍰 Cakeulator

### The Norwegian Kakebord Calculator

**Preserving Norwegian traditions, one cake at a time**

A web application that calculates how many cakes you need for Norwegian celebrations based on the traditional *kakebord* (cake table) custom—because nothing says Norwegian hospitality quite like having way too many homemade cakes.

[Live Demo](https://cakeulator.jamesinglis.no) | [Report Bug](../../issues) | [Request Feature](../../issues)

---

## 🇳🇴 What is a Kakebord?

The **kakebord** is one of Norway's most cherished traditions at family celebrations. It's a beautiful display of community and *dugnad* culture, where guests showcase their baking skills by bringing homemade cakes. The result? A stunning table overflowing with variety—far more than anyone could possibly eat, but that's precisely the point.

### The Problem This Solves

Ever been invited to a Norwegian birthday party, confirmation, or family gathering and wondered: *"How many cakes should I actually plan for?"* You're not alone. The unwritten rules can be confusing:

- One cake for every 3 adults? Or is it 4?
- Do teenagers count?
- What about grandparents who love to bake?
- Does anyone actually eat all these cakes?

**Cakeulator** takes the guesswork out of Norwegian cake planning with empirically-researched calculations from Agder and Rogaland regions.

---

## ✨ Features

### 🎯 Basic Mode

Quick calculation using the core formula: **1 cake per 3 people** (rounded up)

- Count adults (18+)
- Count teenagers (12-17)
- Children don't count (they're happy with one type of cake)
- Instant results

### 🧮 Advanced Mode

Detailed calculations with life stage multipliers based on real-world observations:

- **Adults without children**: ×1.0 (baseline)
- **Adults with children**: ×1.5 (they bring extra to show their kids traditional baking)
- **Adults with grandchildren**: ×4.0 (grandparents go all out!)
- **Professional bakers**: +2 cakes each (they can't resist showcasing their skills)

### 📊 Transparency

- View calculation breakdowns
- Understand the math behind the magic
- Learn about the cultural context
- Local storage saves your preferred mode

---

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your changes live.

### Build for Production

```bash
npm run build
```

Creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 🛠️ Built With

| Technology       | Purpose                   |
|:-----------------|:--------------------------|
| **React 18**     | UI framework              |
| **TypeScript**   | Type safety               |
| **Vite**         | Lightning-fast build tool |
| **Tailwind CSS** | Utility-first styling     |
| **Lucide React** | Beautiful icons           |

## 🚢 Deployment

This is a static single-page application (SPA) that can be deployed anywhere.

- **Build command:** `npm install && npm run build`
- **Publish directory:** `dist`

### Recommended Platforms

- **Vercel** - Zero-config deployment
- **Netlify** - Drag & drop the `dist` folder
- **GitHub Pages** - Free hosting for open source
- **Any static host** - Upload the `dist` folder contents

### Server Configuration

If deploying to a traditional web server, configure it to serve `index.html` for all routes:

<details>
<summary>Nginx Configuration</summary>

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
</details>

<details>
<summary>Apache Configuration (.htaccess)</summary>

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```
</details>

## 📁 Project Structure

```
cakeulator/
├── src/
│   ├── Cakeulator.tsx    # Main component with all the cake logic
│   ├── main.tsx          # React app entry point
│   └── index.css         # Tailwind CSS imports
├── public/
│   └── cake-icon.svg     # Favicon
├── index.html            # HTML template
├── package.json          # Dependencies & scripts
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
└── tailwind.config.js    # Tailwind CSS configuration
```

---

## 🤝 Contributing

Contributions are welcome! Whether it's:

- Regional variations in cake calculations
- Bug fixes
- Feature suggestions
- Documentation improvements
- Translations

Please feel free to open an issue or submit a pull request.

### Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/cakeulator.git`
3. Create a branch: `git checkout -b feature/amazing-feature`
4. Make your changes
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Based on empirical research from Agder and Rogaland regions
- Inspired by countless Norwegian family gatherings and a Slack water cooler discussion with the amazing team at LabradorCMS
- Built with love for preserving cultural traditions
- Special thanks to all the Norwegian grandparents who always bring too many cakes

---

## 📮 Contact

Have questions about Norwegian cake traditions? Found a bug? Want to share your kakebord photos?

- Open an [issue](../../issues)
- Visit the [live demo](https://cakeulator.jamesinglis.no)

---

<div align="center">

**Cakeulator™** • *Preserving Norwegian traditions, one cake at a time*

Made with ❤️ and 🍰

</div>
