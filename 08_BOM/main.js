/*
    BOM [Browser Object Model]
    - Introduction
    --- Window Object Is The Browser Window
    --- Window Contain The Document Object
    --- All Global Variables And Objects And Functions Are Members Of Window Object
    ------ Test Document And Console
    - What Can We Do With Window Object ?
    --- Open Window
    --- Close Window
    --- Move Window
    --- Resize Window
    --- Print Document
    --- Run Code After Period Of Time Once Or More
    --- Fully Control The URL
    --- Save Data Inside Browser To Use Later
*/




//========================================================================================//
//========================================================================================//
//========================================================================================//
//========================================================================================//


/*
    BOM [Browser Object Model]
    - alert(Message) => Need No Response Only Ok Available
    - confirm(Message) =>  Need Response And Return A Boolean
    - prompt(Message, Default Message) => Collect Data
*/

// window.prompt(`What's your Name`, `Answer`)

//========================================================================================//
//========================================================================================//
//========================================================================================//
//========================================================================================//

/*
    BOM [Browser Object Model]
    - setTimeout(Function, Timeout, Additional Params)
    - clearTimeout(Identifier)
*/

// setTimeout(function () {
//     console.log(`Msg`)
// }, 3000)

// setTimeout(sayMsg, 3000)

// function sayMsg() {
//     console.log(`I am ROBOT`)
// }

// setTimeout(sayMsg, 3000, `Dark`, 20)

// function sayMsg(user, age) {
//     console.log(`This Message is for ${user}, his age is ${age} Years Old`)
// }

// let counter = setTimeout(sayMsg, 3000,)

// function sayMsg() {
//     console.log(`This is Message`)
// }

// let btn = document.querySelector(`button`)
// btn.onclick = function () {
//     clearTimeout(counter)
// }

//========================================================================================//
//========================================================================================//
//========================================================================================//
//========================================================================================//

/*
    BOM [Browser Object Model]
    - setInterval(function, Millseconds, Additional Params)
    - clearInterval(Identifier)
*/

// setInterval(function() {
//     console.log(`Hello Friend`)
// }, 1000)

// let div = document.querySelector(`div`)

// function countDown() {
//     div.innerHTML -= 1;
//     if (div.innerHTML === '0') {
//         clearInterval(counter)
//     }
// }

// let counter = setInterval(countDown, 1000)

//========================================================================================//
//========================================================================================//
//========================================================================================//
//========================================================================================//

/*
    BOM [Browser Object Model]
    - location Object
    --- href Get / Set [URL || Hash || File || Mail]
    --- host
    --- hash
    --- protocol
    --- reload()
    --- replace()
    --- assign()
*/

// console.log(location)

// console.log(location.href)

// location.href = `/#sec01`


// console.log(location.host)
// console.log(location.hostname)

// console.log(location.protocol)

// console.log(localStorage.hash)

// location.reload()    //Reloads the Page

// location.replace(`https://google.com`)

// location.assign(`https://google.com`)


//========================================================================================//
//========================================================================================//
//========================================================================================//
//========================================================================================//

/*
    BOM [Browser Object Model]
    - open(URL [opt], Window Name Or Target Attr [Opt], Win Features [opt], History Repeat)
    - close()
    - Window Features
    --- width [Num]
    --- height [Num]
    --- left [Num]
    --- right [Num]


    Search: 
    - Window.Open Window Features
*/

