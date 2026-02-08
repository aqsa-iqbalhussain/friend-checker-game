import inquirer from "inquirer";
let isFriend = await inquirer.prompt([


    {
        name:"name",
        type:"string",
        message:"Enter your friend name"
    }
])
if (isFriend.name==="Safia"|| isFriend.name==="Ayesha"){
    console.log(`${isFriend.name} is your best friend`);
}else {
    console.log(`${isFriend.name} is not your friend`);
}
