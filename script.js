document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Update active class
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Reveal animations on scroll
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // --- Modal Logic ---
    const modal = document.getElementById('project-modal');
    const modalDetails = document.getElementById('modal-details');
    const closeModal = document.querySelector('.close-modal');
    const viewButtons = document.querySelectorAll('.view-details-btn');

    const projectData = {
        ecommerce: `
            <h2>E-Commerce Platform</h2>
            <p>A comprehensive e-commerce solution built with the MERN stack.</p>
            <ul>
                <li>User authentication and authorization (JWT)</li>
                <li>Product browsing, filtering, and search functionality</li>
                <li>Dynamic shopping cart and seamless checkout process</li>
                <li>Admin dashboard for managing products and orders</li>
                <li>Responsive UI prioritizing mobile-first design considerations</li>
            </ul>
        `,
        portfolio: `
            <h2>Personal Portfolio Website</h2>
            <p>A modern, interactive portfolio demonstrating frontend development skills.</p>
            <ul>
                <li>Responsive component-based architecture using React</li>
                <li>Fluid animations using Framer Motion</li>
                <li>Optimized performance and SEO through Next.js SSG</li>
                <li>Custom sleek dark-mode aesthetic with ambient glow effects</li>
            </ul>
        `
    };

    if (viewButtons && modal) {
        viewButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const project = btn.getAttribute('data-project');
                modalDetails.innerHTML = projectData[project] || '<p>Details coming soon.</p>';
                modal.classList.add('show-modal');
            });
        });

        closeModal.addEventListener('click', () => {
            modal.classList.remove('show-modal');
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show-modal');
            }
        });
    }
});
