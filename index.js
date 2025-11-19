let myLead = []
const inputEl = document.getElementById("input-el")
const saveEl = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteEl = document.getElementById("delete-btn")
const tabEl = document.getElementById("tab-btn")
const leandsFromLOcalStorage = JSON.parse(localStorage.getItem("myLead"))


if (leandsFromLOcalStorage) {
    myLead = leandsFromLOcalStorage
    render(myLead)
}


tabEl.addEventListener("click", function () {

    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        myLead.push(tabs[0].url)
        localStorage.setItem("myLead", JSON.stringify(myLead))
        render(myLead)

    })

})


function render(Leads) {
    let listItems = ""
    for (let i = 0; i < Leads.length; i++) {
        listItems += `
        <li>
        <a href= ${Leads[i]} target='_blank'>${Leads[i]}</a>
        </li>`
    }
    ulEl.innerHTML = listItems
}


saveEl.addEventListener("click", function input() {
    myLead.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLead", JSON.stringify(myLead))
    render(myLead)
    console.log(localStorage.getItem("myLead"))
})


deleteEl.addEventListener("dblclick", function del() {

    localStorage.clear()
    myLead = []
    render(myLead)
})