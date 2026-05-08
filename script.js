/* 1. Navigation Scroll Effect */
window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    }
});

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const status = document.getElementById('status');

        // Clear previous errors
        [name, email, message].forEach(el => {
            if (el) el.classList.remove('error', 'shake');
        });
        
        // Simple Validation
        if (!name.value || !email.value || !message.value) {
            status.innerHTML = "<span class='error-msg'>⚠️ Please fill out all fields!</span>";
            if (!name.value) name.classList.add('error', 'shake');
            if (!email.value) email.classList.add('error', 'shake');
            if (!message.value) message.classList.add('error', 'shake');
            return;
        }

        status.innerHTML = "<span class='success-msg'>Sending...</span>";

        // --- THE EMAILJS PART ---
        // Replace these three strings with your actual IDs from EmailJS
        const serviceID = 'service_rbx10cf';
        const templateID = 'template_ye2xvb9';

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                status.innerHTML = "<span class='success-msg'>✅ Message sent successfully!</span>";
                contactForm.reset();
            }, (err) => {
                status.innerHTML = "<span class='error-msg'>❌ Failed to send. Please try again.</span>";
                console.log("FAILED...", err);
            });
    });
}

/* 3. GSAP Animations (Ensure GSAP & ScrollTrigger scripts are loaded in HTML first) */
if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // About Me Image
    gsap.from(".about-photo-wrapper", {
        scrollTrigger: {
            trigger: ".about-photo-wrapper",
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });

    // About Me Text
    gsap.from(".about-text-side", {
        scrollTrigger: {
            trigger: ".about-text-side",
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });

    // Education Cards
    gsap.from(".edu-item", {
        scrollTrigger: {
            trigger: ".edu-timeline",
            start: "top 80%",
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)"
    });

    // Experience Icons
    gsap.from(".experience-item", {
    scrollTrigger: {
        trigger: ".experience-section",
        start: "top bottom", // Changed to 'top bottom' to ensure it fires immediately
        toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    stagger: {
        amount: 0.5,
        grid: "auto",
        from: "center"
    },
    ease: "back.out(1.7)",
    // Safety Net: Force visibility if the animation starts
    onStart: () => {
        console.log("Experience animation started!");
        gsap.set(".experience-item", { visibility: "visible" });
    },
    // Final check: Ensure they are 100% visible when done
    onComplete: () => {
        gsap.set(".experience-item", { opacity: 1, visibility: "visible" });
    }
});

    // Project Cards
    gsap.from(".project-card, .card", {
    scrollTrigger: {
        trigger: ".project",           // Make sure this class exists in your HTML
        start: "top bottom",
        toggleActions: "play none none none"
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    onStart: () => console.log("Project animation started!"),
    onComplete: () => gsap.set(".project-card, .card", { opacity: 1, visibility: "visible" })
});
}