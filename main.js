const heroContainer = document.querySelector(".hero_container")
const addBtn = heroContainer.querySelector(".add")
const dialogBox = document.querySelector(".add_employee_container")
const employeeList = document.querySelector(".employee_list")
const infoList = document.querySelector(".info_list")
const form = document.forms[0]
const submitBtn = dialogBox.querySelector(".submit")
const exitBtn = dialogBox.querySelector(".exit")


let imgInd = 0
let valid = false


addBtn.addEventListener("click", () => {
    dialogBox.showModal()    
})

form.querySelectorAll("input").forEach(inp => {

    inp.addEventListener("blur", () => {
        if (inp.name != "email" || inp.name != "number") {
            if (inp.value == "") {
                valid = false
                inp.style.backgroundColor = "red"
            } else {
                valid = true
                if (inp.hasAttribute("style")) {
                    inp.removeAttribute("style")
                }

            }
        } 

        if (inp.name == "email") {
            validateInput(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, inp)
        } 

        if (inp.name == "number") {
            validateInput(/^[0-9]{10}$/, inp)
        } 

        console.log(valid)
        

    })
    


})

exitBtn.addEventListener("click", () => {

    form.querySelectorAll("input").forEach(inp => {
        if (inp.hasAttribute("style")) {
            inp.removeAttribute("style")
        }
    })

    if (dialogBox.querySelector("p.errMsg")) {
        dialogBox.querySelector("p.errMsg").remove()
    }
    dialogBox.close()

})

submitBtn.addEventListener("click", () => {
    const validInputs = [...form.querySelectorAll("input")].every(inp => {
            return inp.value != "" && valid == true
    })


    const emptyInputs = [...form.querySelectorAll("input")].some(inp => {
            return inp.value == ""
    })

    if (!validInputs || emptyInputs) {
        
        if (dialogBox.querySelector("p.errMsg") == null) {
            const par = document.createElement("p")
            par.className = "errMsg"
            par.textContent = "Please fill in all fields."
    
            form.insertAdjacentElement("afterbegin", par)
        }

        form.querySelectorAll("input").forEach(inp => {
             if (inp.value == "") {
                inp.style.backgroundColor = "red"
            } else {
                if (inp.hasAttribute("style")) {
                    inp.removeAttribute("style")
                }
            }
        })

        return
    }

    if (validInputs && dialogBox.querySelector("p.errMsg")) {
        dialogBox.querySelector("p.errMsg").remove()
    }

    dialogBox.close()
    fillEntry()

    form.querySelectorAll("input").forEach(inp => {
        inp.value = ""
    })
})

function validateInput(pattern, input) {
    if (input.value.match(pattern)) {
        valid = true
        if (input.hasAttribute("style")) {
            input.removeAttribute("style")
        }
    } else {
        valid = false
        inp.style.backgroundColor = "red"

    }
}


function fillEntry() {
    console.log(form["first"].value)
    console.log(form["last"].value)
    console.log(form["email"].value)
    console.log(form["number"].value)

    const employeeDiv = document.createElement("div")
    employeeDiv.className = "employee"
    employeeDiv.innerHTML = `
            <div class="name">${form["first"].value} ${form["last"].value}</div>
            <span>&times;</span>
    `

    if (imgInd >= 9) {
        imgInd = 0
    } 

    imgInd = imgInd+1


    const personDetails = document.createElement("div")
    personDetails.className = "person_details"
    personDetails.innerHTML = `
        <div class="img">
            <img src="./Images/headshot-${imgInd}.jpg" alt="${form["first"].value}">
        </div>
        <div class="name">${form["first"].value} ${form["last"].value} <span>(${form["age"].value})</span></div>
        <div class="address">${form["address"].value} <span class="city-state">${form["city"].value}, ${form["state"].value}</span></div>
        <div class="email">${form["email"].value}</div>
        <div class="phone-num">${form["number"].value}</div>
    `

    employeeList.insertAdjacentElement("beforeend", employeeDiv)
    infoList.insertAdjacentElement("beforeend", personDetails)

    const personsDetails = document.querySelectorAll(".person_details")
    const employeeDivs = document.querySelectorAll(".employee")

    console.log(personsDetails)
    console.log(employeeDivs)

    selectEmployee(personsDetails, employeeDivs)

}

function selectEmployee(personDetails, employeeDivs) {

    personDetails.forEach((person, ind) => {
        if (ind == 0) {
            person.style.display = "flex"
        } else {
            person.style.display = "none"
        }
    })

    employeeDivs.forEach((emp, ind) => {
        emp.addEventListener("click", () => {

            personDetails.forEach((person, i) => {
                if (ind == i) {
                    person.style.display = "flex"
                } else {
                    person.style.display = "none"
                }
            })

            const exit = emp.querySelector("span")

            exit.addEventListener("click", () => {
                emp.remove()
                personDetails[ind].remove()
            })

        })
    })

}