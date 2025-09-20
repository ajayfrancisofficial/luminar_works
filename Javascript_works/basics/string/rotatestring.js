//wrtie a fn to rotate a string
//hello            //last 2 elemnts comes first
//lohel

//luminar
//arlumin
function rotate(s){
    return s.slice(-2,)+s.slice(0,-2)
}
console.log(rotate('hello'));
console.log(rotate('luminar'));

