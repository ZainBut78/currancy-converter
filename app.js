// ➡️ YEH CHANGE KIYA: base_url ko aise banao, latest ke baad kuch mat likho
const base_url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const dropdowns = document.querySelectorAll('.dropdown select')

const btn = document.querySelector('form button')

const msg = document.querySelector ('.msg')

const fromCurr = document.querySelector('.from select')

const toCurr = document.querySelector('.to select')



// for of loop study...after
for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement('option')
        newOption.innerText = currCode
        // hum chte from main usd aye or to pk to..
        if (select.name === 'from' && currCode === 'USD') {
            newOption.selected = 'selected'
        } else if (select.name === 'to' && currCode === 'PKR') {
            newOption.selected = 'selected'
        }
        // newoption k variable ko select name k ander bhjje gy
        select.append(newOption);
    }
    select.addEventListener('change', (evt) => { // learning and understanding
        updateFlag(evt.target) // learning and understanding
    })
}

const updateFlag = (element) => {
    let currCode = element.value;   // ?
    let countryCode = countryList[currCode]  // ?
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector('img')
    img.src = newsrc // ?
}

btn.addEventListener('click', async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector('.amount input')
    let amtVal = amount.value
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1
        amount.value = '1'
    }

    const fromLowerValue = fromCurr.value.toLowerCase();
    const toLowerValue = toCurr.value.toLowerCase();

    console.log(fromLowerValue, toLowerValue);

    const url = `${base_url}${fromLowerValue}.json`;  // ✅ Ab yeh sahi hai

    let response = await fetch(url);
    
    
    // ➡️ YEH CHANGE KIYA: Response ko JSON mein badlo
    let data = await response.json();  // ✅ JSON parse karna zaroori hai

    // console.log(data[fromLowerValue][toLowerValue]);
    
    let rate = data[fromLowerValue][toLowerValue]
    console.log(rate);  // ➡️ YEH DEKHO: data object milega

    let finalAmount = amount.value * rate
    msg.innerText = `${amtVal} ${fromLowerValue} = ${finalAmount} ${toLowerValue}`
})