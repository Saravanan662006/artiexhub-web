document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Mobile menu toggle
        const menuBtn = document.getElementById('menuBtn');
        menuBtn.addEventListener('click', function() {
            alert('Mobile menu would open here. Add your mobile menu implementation.');
        });

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.service-card, .section-text').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(el);
        });  
document.addEventListener("DOMContentLoaded", () => {
    // Select ONLY the filter buttons (not navbar buttons)
    const buttons = document.querySelectorAll(
        "nav:not(.navbar) button"
    );
    const projects = document.querySelectorAll(".project-link");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            // Active button styling (already in your CSS)
            buttons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // Filter projects
            projects.forEach(project => {
                const match =
                    filter === "all" ||
                    project.dataset.category === filter;

                project.style.display = match ? "block" : "none";
            });
        });
    });
});

