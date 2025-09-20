//write a fn to validate indian mobile no.
//"+919897675432"

function validate(ph){
    return ph.startsWith('+91')&&ph.length==13?"valid":"invalid"
}
console.log(validate("+919897675432"));
console.log(validate("+929897675432"));
console.log(validate("+91989767543"));
console.log(validate("+91989767588432"));
