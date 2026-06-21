    // Scroll Animation for Skill Bars
    function animateSkills() {
        const skillBars = document.querySelectorAll('.skill-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = bar.getAttribute('data-width');
                    
                    // Trigger animation
                    setTimeout(() => {
                        bar.style.width = `${targetWidth}%`;
                    }, 200);
                    
                    // Unobserve after animation
                    observer.unobserve(bar);
                }
            });
        }, {
            threshold: 0.4,
            rootMargin: "0px 0px -50px 0px"
        });

        skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    // Run animation when page loads
    window.addEventListener('load', animateSkills);
    
    // Re-trigger if user scrolls back up (optional enhancement)
    let skillsAnimated = false;
    window.addEventListener('scroll', () => {
        const skillsSection = document.getElementById('skills');
        const rect = skillsSection.getBoundingClientRect();
        
        if (rect.top < window.innerHeight * 0.75 && !skillsAnimated) {
            animateSkills();
            skillsAnimated = true;
        }
    });

    var typed = new Typed("#typing", {
    strings: [
      "Machine Learning",
      "AI Developer",
      "Python Developer",
      "Data Scientist"
    ],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true
    });