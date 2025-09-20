// 2.Write a function to remove the given symbols from the string. The symbols are !?.,-

// eg:
// var s="So the next time you’d like to really unplug and rewind?, consider one of these beautiful car-free places around the world, from Kenya to Kyoto!. Just remember to pack comfortable shoes."
// removeSybmbols(s)

// out:
// "So the next time you’d like to really unplug and rewindconsider one of these beautiful carfree places around the world from Kenya to Kyoto Just remember to pack comfortable shoes"

var s="So the next time you’d like to really unplug and rewind?, consider one of these beautiful car-free places around the world, from Kenya to Kyoto!. Just remember to pack comfortable shoes."
console.log(removeSymbols(s));
function removeSymbols(str){
    newstr=''
    for(i of str){
        if(i!='!'&&i!='?'&&i!='.'&&i!=','&&i!='-'){
            newstr+=i
        }
    }
    return newstr
}