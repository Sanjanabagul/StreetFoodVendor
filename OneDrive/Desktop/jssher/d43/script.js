// var h1 = document.querySelector('h1')

// // h1.innerHTML = ' Lets go '

// h1.addEventListener('click', function(){
//     h1.innerHTML = 'Clicked'
//     h1.style.color = 'pink'
//     h1.style.backgroundColor = 'crimson'
// })

        var btn = document.querySelector('button')
        var box = document.querySelector('#box')

        btn.addEventListener('click', function(){

            var c1 = Math.floor(Math.random()*256)
            var c2 = Math.floor(Math.random()*256)
            var c3 = Math.floor(Math.random()*256)

            // console.log(c1,c2,c3);
            box.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`
        })

// var arr = ['vedant', 'abhi','souvik','sumit','ankit','satvik','sarthak','rutic','rucha','pucha']

// // console.log(arr.length);
// var a = Math.floor(Math.random()*arr.length)

// console.log(arr[a]);

//      ARRAY OF OBJECTS

var arr = [

    {
        team : 'RCB',
        primary: 'blue',
        secondary : 'yellow'
    },
    {
        team : 'MI',
        primary: 'green',
        secondary : 'black'
    },
    {
        team : 'PBKS',
        primary: 'pink',
        secondary : 'yellow'
    },
    {
        team : 'BK',
        primary: 'aqua',
        secondary : 'gold'
    },
    {
        team : 'USB',
        primary: 'pink',
        secondary : 'grey'
    },
    {
        team : 'KKR',
        primary: 'blue',
        secondary : 'white'
    }
]

var btn = document.querySelector('button')
var h1 = document.querySelector('h1')
var main = document.querySelector('main')

btn.addEventListener('click',function(){

    var num = Math.floor(Math.random()*arr.length)

    h1.innerHTML = arr[num].team
    h1.style.backgroundColor = arr[num].primary
    main.style.backgroundColor = arr[num].secondary
})

