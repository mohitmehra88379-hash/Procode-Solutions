// Add sticky navigation background on scroll
let navBar = document.querySelector('.navigation-wrap');
window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
        navBar.classList.add('scroll-on');
    } else {
        navBar.classList.remove('scroll-on');
    }
});

// Hide mobile menu after clicking a link
let navLinks = document.querySelectorAll('.nav-link');
let navCollapse = document.querySelector('.navbar-collapse.collapse');
navLinks.forEach(function (a) {
    a.addEventListener("click", function () {
        navCollapse.classList.remove("show");
    })
})

// Number Counter Animation
document.addEventListener("DOMContentLoaded", () => {
    function counter(id, start, end, duration) {
        let obj = document.getElementById(id),
            current = start,
            range = end - start,
            increment = end > start ? 1 : -1,
            // Calculate step time, default to 1ms if it calculates to 0 to prevent infinite loops
            step = Math.abs(Math.floor(duration / range)) || 1, 
            timer = setInterval(() => {
                current += increment;
                if (obj) {
                    obj.textContent = current;
                }
                if (current >= end) {
                    clearInterval(timer);
                    obj.textContent = end; // Ensure it ends exactly on the target number
                }
            }, step);
    }

    // Set up an Intersection Observer to trigger the animation only when scrolled into view
    let observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // The parameters are: element ID, start number, end number, duration in ms
                counter("count1", 0, 1287, 3000);
                counter("count2", 0, 5786, 2500); 
                counter("count3", 0, 1440, 3000);
                counter("count4", 0, 7110, 3000);
                
                // Stop observing once the animation has triggered so it doesn't repeat
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.5 }); // 0.5 means the animation starts when the section is 50% visible

    // Target the counter section for the observer
    let counterSection = document.querySelector('.counter-section');
    if (counterSection) {
        observer.observe(counterSection);
    }
});