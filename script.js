AOS.init({
  duration: 1000,
  once: true,
});

var typed = new Typed("#typing", {
  strings: [
    "Data Analyst",
    "Python Developer",
    "Machine Learning Enthusiast",
    "Power BI Developer"
  ],
  typeSpeed: 80,
  backSpeed: 40,
  loop: true

});
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        const increment = target / 50;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCount, 30);
        } else {
            counter.innerText = target;
        }
    };

    updateCount();
});