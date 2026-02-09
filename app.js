const yargs=require("yargs");

///////tesk delete command by id//////
yargs.command({
    command:"delete",
    describe:"to delete an item",
    builder:{
        id:{
            describe:"this is id of the item to be deleted",
            demandOption:true, ////require
            type:"number"
        },
        fname:{
            describe:"this is first name delete command",
            demandOption:true, ///require
            type:"string",
        },
        lname:{
            describe:"this is first name delete command",
            demandOption:false , //not require
            type:"string", 
        }
    },
      handler: (argv) => {
        console.log("Item to delete:");
        console.log(`ID: ${argv.id}`);
        console.log(`First Name: ${argv.fname}`);
        if(argv.lname) {
            console.log(`Last Name: ${argv.lname}`);
        }
        console.log("The item has been successfully deleted.");
    }


}) 
yargs.parse(); 



