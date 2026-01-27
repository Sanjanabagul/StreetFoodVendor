var allbtn = document.querySelectorAll('button')

allbtn.forEach(function(elem){
    elem.addEventListener('click',function(){
        // elem.innerHTML='remove'
        if(elem.innerHTML == 'Add friens'){
            elem.innerHTML = 'Remove'
        }else{
            elem.innerHTML = 'Add friens'
        }
        
    })
})
