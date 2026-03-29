require("dotenv").config();
const prompt = require('prompt-sync')();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGODB_URI);

const customerSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const Customer = mongoose.model("Customer", customerSchema);


const Process = async () => {
    console.log("Welcome to the CRM");

    let running = true;
    while (running) {
        console.log (`
        What would you like to do?
            1. Create a customer
            2. View all customers
            3. Update a customer
            4. Delete a customer
            5. Quit`);

    const choice = prompt ("Number of action to run:")
    if (choice === "1") {
      const name = prompt("Enter customer name: ");
      const age = Number (prompt("Enter customer age: "));
      await Customer.create({ name, age });
      console.log("Customer created!\n");
    }

    else if (choice === "2") {
      const customers = await Customer.find();
      console.log("\nBelow is a list of customers:\n");
      
      customers.forEach((c) => {
        console.log(
          `id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`
        );
    });
    console.log("");
    } 

    else if (choice === "3") {
        const customers = await Customer.find();
        console.log("\nBelow is a list of customers:\n");

        customers.forEach((c) => {
        console.log(
          `id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`
        );
        });

        const id = prompt(
        "\nCopy and paste the id of the customer you would like to update here: "
        );

        const name = prompt("What is the customer's new name? ");
        const age = Number(prompt("What is the customer's new age? "));

        await Customer.findByIdAndUpdate(id, {
            name,
            age,
        });
        console.log("Customer updated!\n");
    }

    else if (choice === "4") {
        const customers = await Customer.find();
        console.log("\nBelow is a list of customers:\n");   

        customers.forEach((c) => {
        console.log(
          `id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`
        );
        });

        const id = prompt(
        "\nCopy and paste the id of the customer you would like to delete here: "
        );

        await Customer.findByIdAndDelete(id);
        console.log("Customer deleted!\n");
    }

    else if (choice === "5") {
      console.log("Exiting...");
      running = false;
    }

    else {
      console.log("Invalid choice, try again.\n");
    }
    }
    mongoose.connection.close();
};

Process();