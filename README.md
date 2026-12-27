# Pasaraya Yawata (Jitra) - Corporate Website

Course: IMD318 — Introduction to Web Content Management and Design  
Assessment: Group Assignment (Corporate Website Design, Development & Deployment)  
Live Website: [https://ameliamayona.github.io/Pasaraya_Yawata_Jitra/pages/index.html]
Repository: [https://github.com/AmeliaMayona/Pasaraya_Yawata_Jitra]
Report Repository: [https://github.com/AmeliaMayona/Pasaraya_Yawata_Jitra_Report]
---

## 1. Project Purpose & Organisation Overview
This project is a multi-page corporate website for **Pasaraya Yawata (Jitra)** (*Pilihan Seisi Keluarga*, located at No. 1, Bandar Darulaman Jaya, 06000 Jitra, Kedah). It presents the store's company profile, shopping departments, product catalogue, seasonal promotions, and official contact channels with a consistent visual identity.

> Disclaimer: Created for academic coursework under IMD318. Unless officially authorised, this website does not represent an official commercial portal of Pasaraya Yawata.

---

## 2. Team Members & Roles
| Name | Student ID | Primary Responsibilities |
| :--- | :--- | :--- |
| AMELIA SUSANTI BINTI ABU BAKAR | 2024227206 | Project Lead & GitHub Management, Home Page (pages/index.html), Responsive CSS & Vanilla JavaScript (js/script.js), Media Optimization & Path QA, & Main Project Report Handler |
| MUHAMMAD KHAIRUL IKHWAN BIN ABDULLAH | 2024295708 | About Us (pages/about.html), Corporate Identity, & CSS for Layout Consistency |
| NURDAMIA' INSYIRAH BINTI JAAFAR | 2024244682 | Departments (pages/departments.html), Promotions (pages/promotions.html), Products Catalogue (pages/products.html), Media Optimization, & Main Project Report Documentation |
| NUR KHAIRINA DAMIA BINTI MOHAMAD SOPIAN | 2024237146 | Report Documentation Assistant |

---

## 3. Website Structure & Pages
The site comprises five linked HTML5 pages under `pages/` sharing a sticky header, Yawata logo/favicon, awning divider, and footer:

- **Home (`pages/index.html`):** Full-bleed seasonal hero banner, interactive **Shop By Need** department strip, 39th Anniversary banner (`yawata_anniversary.jpg`), multi-slide *School Holiday & Christmas Sale* flyer card, *Beli & Menang* announcement card, and quick links to About & Services.
  
- **About Us (`pages/about.html`):** Hero banner (`yawata_banner.jpg`), company profile & registration details, history timeline, vision & mission, and community commitment.

- **Departments & Services (`pages/departments.html`):** Overview of the five core departments (Fresh Food, Dry Ingredients, Beverages & Snacks, Household Essentials, Clothing & Apparel) plus customer service counter, hamper enquiries, payment options, and Google Maps access.

- **Products Catalogue (`pages/products.html`):** Hero banner (`yawata_products.jpg`), breadcrumb navigation, sticky category sidebar, and department product grids (including Men's, Women's, Children's, and Unisex Accessories under Clothing & Apparel).

- **Promotions & News (`pages/promotions.html`):** Hero banner (`yawata_anniversary_2.jpg`), featured *School Holiday & Christmas Sale* and *Back to School* flyer slideshows, past promotions, announcements (*Beli & Menang*, *Winter Solstice Festival*), and Facebook links.

---

## 4. Key Features & Technical Implementation
- **Consistent Hero & Header System:** Page-scoped body classes (`.home-page`, `.about-page`, `.products-page`, `.promotions-page`) apply full-bleed hero banners with dark maroon overlays, `aria-current="page"` navigation states, relative `../images/promotion/yawata_logo.png` header/favicon assets, and a scalloped awning divider.
  
- **Interactive Navigation & Media:** Client-side enhancements in `js/script.js` power the live header date/time clock, automatic and manual card flyer slideshows, & festive snow overlay (with `prefers-reduced-motion` support).

- **Responsive CSS3 (`css/style.css`):** Built with CSS custom properties, Flexbox, and CSS Grid, including uncropped banner containment (`.promo-banner img`), responsive `.need-grid` breakpoints, and a sticky category sidebar.

- **Direct Contact & Static Hosting:** Footer and service cards link directly to WhatsApp (`+60 16-556 6838`), email (`yawatajitrakda@gmail.com.my`), and the official Facebook page. No backend contact form or server-side processing is included.

---

## 5. Folder Structure
```text
Yawata_Website_Project/
├── css/
│   └── style.css               # Shared stylesheet, hero classes & responsive rules
├── images/
│   ├── beveragessnacks/
│   ├── clothingapparel/
│   ├── dryingredients/
│   ├── freshfood/
│   ├── householdessentials/
│   └── promotion/              # Hero banners, flyers, anniversary art & yawata_logo.png
├── js/
│   └── script.js               # Live clock, card slideshows, & snow canvas.
├── pages/
│   ├── index.html              # Home page
│   ├── about.html              # Company profile, history & vision/mission
│   ├── departments.html        # Departments & customer services
│   ├── products.html           # Categorised product catalogue
│   └── promotions.html         # Featured/past promotions & announcements
├── .gitignore                  # Ignored OS/editor files
└── README.md                   # Project documentation
