  let counters = document.querySelectorAll(".counter-number");

counters.forEach(counter => {
  let target = +counter.dataset.target;
  let count = 0;
  let increment = Math.ceil(target / 100);

  let update = setInterval(() => {
    count += increment;
    if (count >= target) {
      counter.innerText = target;
      clearInterval(update);
    } else {
      counter.innerText = count;
    }
  }, 20);
});











