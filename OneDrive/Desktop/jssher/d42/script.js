var h1 = document.querySelector('h1')
console.log(h1);

h1.innerHTML = 'chnage'

h1.style.color = 'pink'
h1.style.backgroundColor = 'green'

// h1.innerHTML = 'changed '

h1.addEventListener('click', function(){
    console.log("hello");
    
})