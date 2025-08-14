const welcomeMsg = document.querySelector(".welcomeMsg")
const form = document.querySelector(".form")

if(form){
    const lastname = form.querySelector("input[name='lastname']")
    const firstName = form.querySelector("input[name='firstname']")
    const date = form.querySelector("input[name='firstdate']")
    const time = form.querySelector("input[name='time']")

    /* const actuDateAAndTimeAndTime = Date */
    let actuDateAndTime = new Date
    actuDateAndTime = actuDateAndTime.toLocaleString("fr")
    const actuDateAndTimeSplit = actuDateAndTime.split(" ")
    let actuDate = actuDateAndTimeSplit[0]
    const actuDateSplit = actuDate.split("/")

    let neutrValue = actuDateSplit[0]
    actuDateSplit[0] = actuDateSplit[2]
    actuDateSplit[2] = neutrValue
    actuDate =actuDateSplit.join("-")
    actuDateAndTimeSplit[0] = actuDate
    actuDateAndTime = actuDateAndTimeSplit.join(" ")
   console.log(actuDateAndTime)
    
    form.addEventListener("submit", e=>{
        e.preventDefault()
        
        const firstNameTable = firstName.value.split(" ")
        
        for(let i = 0; i < (firstNameTable.length - 1 ); i++){ //l'itération s'arrête sur l'avant dernieer prenom du tableau
            const nameItem = firstNameTable[i]
            firstNameTable[i] = nameItem[0]
        }
        
        const NewFirstName = firstNameTable.join(". ")
        const getDate = date.value+" "+time.value+":00"
        const dateDiff = (new Date(String(actuDateAndTime)) - new Date(String(getDate)))/1000
        console.log(dateDiff)

        let content =` 
            Bonjour ${lastname.value.toUpperCase()} ${NewFirstName.toUpperCase()}.<br>
            Il y a ${dateDiff}</span> Secondes de différence
            entre ${getDate}</span> et ${actuDateAndTime}</span>
        `
        welcomeMsg.innerHTML = content

        welcomeMsg.style.display = "flex"
    })
}