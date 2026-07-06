# Product Requirements Document (PRD)

## 1. Project Overview
A premium, highly interactive portfolio website for **Jeshiko J**, a Computer Science Graduate, Full-Stack Developer, and Cloud & DevOps Engineer. The project aims to showcase his technical skills, projects, professional experience, and certifications in a modern, cyber-glow dark theme.

## 2. Objectives
- Establish a professional and visually stunning online presence.
- Highlight expertise in full-stack development, cloud computing (AWS), and DevOps automation.
- Provide a responsive, fluid user experience with high-performance animations and interactive elements.
- Enable potential employers and collaborators to easily get in touch.

## 3. Target Audience
- Technical recruiters and hiring managers.
- Potential clients and software development teams looking for full-stack/DevOps talent.
- Fellow developers in the open-source community.

## 4. Core Features & Requirements

### A. Navigation Bar
- Fixed top navigation bar.
- Logo: "JJ".
- Links: About, Skills, Services, Projects, Experience, Contact.
- Scroll effect: background opacity increases and a bottom border/shadow appears on scroll.
- Mobile responsiveness: Collapsible hamburger menu on mobile devices.

### B. Hero Section
- Bold, impactful greeting: "Hi, I'm Jeshiko".
- Headline: "Computer Science Graduate | Full-Stack Developer | Cloud & DevOps Engineer".
- Call to Action (CTA) Button: "Start a Project" (scrolls to Contact section).
- Developer profile image (`jeshiko.jpeg`).
- Visual micro-interaction: Interactive floating or pulsing scroll indicator mouse icon.

### C. About Section
- Description of academic background, full-stack experience (Python/Django/JS/MongoDB), internship at Crescent Infotech, and cloud/DevOps interests.
- Layout: 2-column layout (About heading on the left, bio text on the right) matching the design of the original portfolio.

### D. Services Section
- Standard grid displaying four service cards:
  1. **Full-Stack Development**: Python, Django, React, JS, MongoDB, MVC.
  2. **Cloud & DevOps**: AWS, CI/CD, Docker, Kubernetes, Terraform, Ansible.
  3. **UI/UX Design**: Responsive design, React, Tailwind CSS, Interaction Design.
  4. **API & Data Engineering**: RESTful APIs, MongoDB modeling, pandas, scikit-learn.
- Visual micro-interaction: Mouse-tracking 3D tilt/rotation effect on hover.

### E. Skills Section
- A responsive grid of interactive "skill chips".
- Interactive visual effect: hover to glow with accent color, scale up slightly, and increase background brightness.

### F. Projects Section
- Grid or vertical stack of detailed project cards:
  1. **E-Commerce Web Application**: Django backend, responsive frontend, 5+ modules, Optimized loading.
  2. **Hotel New Born – Food Ordering Platform**: Node.js/React/MongoDB, Twilio WhatsApp, Razorpay payment links, CI/CD with Docker.
  3. **Developer Portfolio Website**: React, Vite, Tailwind CSS, Vercel deployment.
- Card contents: Project image/thumbnail placeholder, title, description, technology tags, "Live Demo" button, and "GitHub" button.
- Layout: alternating left/right alignment for image/details on desktop.

### G. Experience & Certifications Section
- Job card: "Software Development Intern — Crescent Infotech" (June 2024 – August 2024) highlighting ML prototype work and manual data handling reduction.
- Grid of certifications: Web Development (NoviTech), Data Science (VEI), Python Full Stack (E-MAX), Interaction Design (Feather), Cloud DevOps (SLA), Data Science (IAMAI).

### H. Contact Section
- CTA: "Let's Create Something Amazing".
- Contact options/buttons: "Get in Touch" (mailto link).
- Social icon links: LinkedIn, Email, Phone.
- Visual feedback on hovering social links (rotation, color shift, glow).

### I. Footer
- Simple copyright notice: "Designed & Developed by Jeshiko J | © 2026 All Rights Reserved".

## 5. Technology Stack & Design System
- **Framework**: React + Vite (chosen by user).
- **Styling**: Modern, custom CSS (or Tailwind if needed, but styling is based on cyber dark mode).
- **Theme**: Cyberpunk / Sleek Dark Mode (accent color: `#7B61FF`, background: `#080808` to `#111111`, glow effect: `rgba(123, 97, 255, 0.25)`).

## 6. Non-Functional Requirements
- **Performance**: High Lighthouse score, optimized asset loading, fast page load.
- **Responsiveness**: Smooth experience across mobile, tablet, and desktop viewports.
- **SEO**: Meta descriptions, title tags, semantic HTML.
