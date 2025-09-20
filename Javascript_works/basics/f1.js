function sumofprime(r1, r2) {
    sum = 0
    for (; r1 <= r2; r1++) {
        for (let i = 2; i < r1; i++) {
            if (r1 % i == 0) {
                sum += r1
                break
            }
        }

    }
    console.log(sum);
}

sumofprime(5,10)