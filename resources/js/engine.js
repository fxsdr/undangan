class Engine {

    constructor() {

        this.sections = [];

        this.init();

    }

    init() {

        this.register();

        this.observe();

    }

    register() {

        this.sections = document.querySelectorAll("section");

    }

    observe() {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                }

            });

        }, {
            threshold: 0.2
        });

        this.sections.forEach(section => {

            observer.observe(section);

        });

    }

}

export default Engine;