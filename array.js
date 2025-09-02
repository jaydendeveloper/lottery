function getOtosLotteryNumbers(){
    const numbers = [];
    const min = 1;
    const max = 99;
    for(let i = 0; i < 5; i++){
        numbers[i] =  Math.floor(Math.random() * (max - min + 1) + min);
    }


    return numbers;
}

const otosSzamok = getOtosLotteryNumbers()
console.log("5os szamok:", otosSzamok)

const getSortedLotteryNumbers = (arr)=> arr.toSorted();

console.log("Sorted:", getSortedLotteryNumbers(otosSzamok))

function getNumberOfHits(guesses, numbers){
const hits = [];
console.log("guesses:", guesses)
console.log("numbers:", numbers)

numbers.forEach(number => {
    if(guesses.includes(number)){
        hits.push(number);
    }
});


return hits.length;
}

console.log("Hits:", numberOfHits(getOtosLotteryNumbers(), getOtosLotteryNumbers()));

function getMonthlyLotteryArrayNumbers(){
    return [
        getOtosLotteryNumbers(),
        getOtosLotteryNumbers(),
        getOtosLotteryNumbers(),
        getOtosLotteryNumbers()
    ]
}
const negyHeti = getMonthlyLotteryArrayNumbers();
console.log("4 heti:", negyHeti);

function getMonthlyLotteryArrayUniqueNumbers(monthlyNumbers){
    const month_numbers = [];


    monthlyNumbers.forEach(numbers => {
        numbers.forEach(number=> {
            month_numbers.push(number);
        })
    })

    return [...new Set(month_numbers)]
}


const negyHetiSzamok = getMonthlyLotteryArrayUniqueNumbers(negyHeti);
console.log("4 heti számok:", negyHetiSzamok);



function monthlyStatistics(monthlyNumbers){
     const array = []

    monthlyNumbers.forEach(numbers => {
        numbers.forEach(number=> {
           //a szám amit keresünk
            let numberCount = 0;
            monthlyNumbers.forEach(numberArray => {
             numberCount = numberArray.filter(num=> num == number).length +1;
            })

           array.push([number, numberCount])
        })
    })

    return array;
}

console.log(monthlyStatistics(negyHeti));