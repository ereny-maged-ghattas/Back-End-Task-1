const fs = require("fs")

const addPerson = (id, fname, lname, age, city) => {
    const allData = loadInfo()
    const duplicatedData = allData.filter((obj) => {
        return obj.id == id
    })
    if (duplicatedData.length == 0) {
        allData.push({
            id: id,
            fname: fname,
            lname: lname,
            age: age,
            city: city
        })
        saveallData(allData)
    } else {
        console.log("ERROR DUPLICATED DATA")
    }
}

const deleteData = (id) => {
    const allData = loadInfo()
    const dataTokeep = allData.filter((obj) => {
        return obj.id !== id
    })
    saveallData(dataTokeep)
}
const deleteAllData = () => {
    saveallData([])
}

const readData = (id) => {
    const allData = loadInfo()
    const itemNeeded = allData.find((obj) => {
        return obj.id == id
    })
    if (itemNeeded) {
        console.log(`
       ID : ${itemNeeded.id}
       First Name : ${itemNeeded.fname}
       Last Name : ${itemNeeded.lname}
       Age : ${itemNeeded.age}
       City : ${itemNeeded.city}
     `)
    } else {
        console.log("ID NOT FOUND")
    }
}
const readAllData = () => {
    const allData = loadInfo()
    console.log(allData)
}

const listData = () => {
    const allData = loadInfo()
    allData.forEach((obj) => {
        console.log(`${obj.Fname} ${obj.Lname} - ${obj.city}`)
    });
}

const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync("data.json", "utf8")
        return JSON.parse(dataJson)
    }
    catch {
        return []
    }
}

const saveallData = (allData) => {
    const dataJson = JSON.stringify(allData, null, 2)
    fs.writeFileSync("data.json", dataJson)
}

module.exports = {
    addPerson,
    deleteData,
    deleteAllData,
    readData,
    readAllData,
    listData
}