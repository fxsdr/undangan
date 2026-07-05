export default function Hero() {

    const hero = document.querySelector(".hero");

    if (!hero) return;

    const items = hero.querySelectorAll("[data-anim]");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            items.forEach((item, index) => {

                item.style.opacity = 0;

                setTimeout(() => {

                    item.classList.add("anim-up");

                }, index * 250);

            });

            observer.disconnect();

        });

    }, {
        threshold: 0.35
    });

    observer.observe(hero);

}