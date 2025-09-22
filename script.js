var btn = document.getElementById('btn');
var box = document.querySelector('.box'); // target the box, not the button

btn.addEventListener("click", () => {
    box.classList.add('hide');
    box.classList.remove('done')

    setTimeout(() => {
        //  box.classList.toggle('hide');
         box.classList.remove('hide');
         box.classList.add('done')
     
    }, 5000);
});


