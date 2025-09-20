// 4.Write a function to find the number of words in given paragraph?
// const paragraph="The Higashiyama-ku ward is one of the best places to experience traditional Kyoto, from the Kiyomizudera and Yasaka Shrines to the Gion geisha district"


function numberofwords(para) {


    count = 0
    if(para==''){
        return count
    }
    for (i of para) {
        if (i == ' ') {
            count++

        }
    }
    return count + 1
}
const paragraph = "The Higashiyama-ku ward is one of the best places to experience traditional Kyoto, from the Kiyomizudera and Yasaka Shrines to the Gion geisha district"
console.log(numberofwords(paragraph));