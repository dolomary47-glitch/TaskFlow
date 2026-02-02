tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#136dec",
                "background-light": "#f6f7f8",
                "background-dark": "#101822",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
}

document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('pricing-toggle');
    const toggleCircle = document.getElementById('toggle-circle');
    const monthlyLabel = document.getElementById('monthly-label');
    const yearlyLabel = document.getElementById('yearly-label');
    const proPrice = document.getElementById('pro-price');

    let isYearly = false;

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            isYearly = !isYearly;

            if (isYearly) {
                // Switch to Yearly
                toggleCircle.classList.remove('left-1');
                toggleCircle.classList.add('right-1');

                // Update Labels
                monthlyLabel.classList.remove('text-[#111418]', 'dark:text-white'); // assuming these are the default high contrast
                monthlyLabel.classList.add('text-[#617289]', 'dark:text-slate-400');

                yearlyLabel.classList.remove('text-[#617289]', 'dark:text-slate-400');
                yearlyLabel.classList.add('text-[#111418]', 'dark:text-white');

                // Update Price ($12 * 0.8 = 9.6)
                proPrice.textContent = '$9.6';
            } else {
                // Switch to Monthly
                toggleCircle.classList.remove('right-1');
                toggleCircle.classList.add('left-1');

                // Update Labels
                monthlyLabel.classList.remove('text-[#617289]', 'dark:text-slate-400');
                monthlyLabel.classList.add('text-[#111418]', 'dark:text-white');

                yearlyLabel.classList.remove('text-[#111418]', 'dark:text-white');
                yearlyLabel.classList.add('text-[#617289]', 'dark:text-slate-400');

                // Update Price
                proPrice.textContent = '$12';
            }
        });
    }

    // Testimonial Carousel Logic
    const testimonials = [
        {
            quote: "\"TaskFlow has completely changed how our design agency handles client feedback. The speed of capture is unmatched.\"",
            author: "Sarah Miller",
            role: "Creative Director, PixelPerfect",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
        },
        {
            quote: "\"I used to juggle five different apps for task management. TaskFlow unified everything into a single, intuitive workflow.\"",
            author: "David Chen",
            role: "Product Manager, TechStream",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
        },
        {
            quote: "\"The AI categorization is like magic. It automatically sorts my messy brain dumps into actionable project lists.\"",
            author: "Emily Watson",
            role: "Freelance Writer",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
        }
    ];

    let currentTestimonialIndex = 0;

    const testimonialQuote = document.getElementById('testimonial-quote');
    const testimonialAuthor = document.getElementById('testimonial-author');
    const testimonialRole = document.getElementById('testimonial-role');
    const testimonialImageContainer = document.getElementById('testimonial-image');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');

    function updateTestimonial(index) {
        const t = testimonials[index];
        testimonialQuote.textContent = t.quote;
        testimonialAuthor.textContent = t.author;
        testimonialRole.textContent = t.role;

        // Update image
        const img = testimonialImageContainer.querySelector('img');
        if (img) {
            img.src = t.image;
        }
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentTestimonialIndex);
        });

        nextBtn.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
            updateTestimonial(currentTestimonialIndex);
        });
    }

    // Modal Logic
    const modal = document.getElementById('get-started-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');

    if (modal) {
        function openModal() {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }

        function closeModal() {
            modal.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling
        }

        openModalBtns.forEach(btn => {
            btn.addEventListener('click', openModal);
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', closeModal);
        }

        // Close on click outside (backdrop)
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }

    // --- Features Page Logic ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const featureCards = document.querySelectorAll('.feature-card');
    const searchInput = document.querySelector('input[placeholder="Search features..."]');

    if (filterBtns.length > 0 && featureCards.length > 0) {
        // Filter by Category
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked
                btn.classList.add('active');

                const category = btn.textContent.trim().toLowerCase();
                filterFeatures(category, searchInput ? searchInput.value : '');
            });
        });

        // Search
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const activeBtn = document.querySelector('.filter-btn.active');
                const category = activeBtn ? activeBtn.textContent.trim().toLowerCase() : 'all features';
                filterFeatures(category, e.target.value);
            });
        }

        function filterFeatures(category, searchTerm) {
            const term = searchTerm.toLowerCase();

            featureCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category').toLowerCase();
                const title = card.querySelector('h3').textContent.toLowerCase();
                const desc = card.querySelector('p').textContent.toLowerCase();

                const matchesCategory = category === 'all features' || category === 'all' || cardCategory === category;
                const matchesSearch = title.includes(term) || desc.includes(term);

                if (matchesCategory && matchesSearch) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        }
    }
});
