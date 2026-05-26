const fs = require("fs")
const yargs = require("yargs/yargs")
const { hideBin } = require("yargs/helpers")
const app = yargs(hideBin(process.argv))
const main = require("./main")
const { type } = require("os")

app.command({
    command: "add",
    describe: "To add an item",
    bulider: {
        id: {
            describe: "This the ID describe in add command",
            demandOption: true,
            type: "number"
        },
        fname: {
            describe: "This the first name describe in add command",
            demandOption: true,
            type: "string"
        },
        lname: {
            describe: "This the last name describe in add command",
            demandOption: true,
            type: "string"
        },
        age: {
            describe: "This the age describe in add command",
            demandOption: true,
            type: "number"
        },
        city: {
            describe: "This the city describe in add command",
            demandOption: true,
            type: "string"
        }
    },
    handler :(x) => {
        main.addPerson(x.id,x.fname,x.lname,x.age,x.city)
    }
})

app.command({
    command : "delete",
    describe : "To delete an item",
    handler :(x) => {
       if (x.all) {
         main.deleteAllData()

      } else if (x.id) {
         main.deleteData(x.id)

      } else {
         console.log("please provide id or --all")
      }
    }
})

app.command({
    command : "read",
    describe :"To read an item",
    bulider : {
        id :{
            describe : "item id",
            demandOption : false,
            type : "number"
        },
        all :{
            describe : "read all data",
            demandOption : false,
            type : "boolen"
        }
    },
    handler :(x) => {
        if (x.all) {
         main.readAllData()

      } else if (x.id) {
         main.readData(x.id)

      } else {
         console.log("please provide id or --all")
      }
    }
})

app.command({
    command : "list",
    describe : "To list data",
    handler :() => {
        main.listData()
    }
})
app.parse()

