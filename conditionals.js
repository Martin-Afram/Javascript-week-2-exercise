  // Step 1: Create an array of colleagues' names
    let colleagues = ["Ama", "Kwame", "Kofi", "Abena", "Yaw"];

    // Step 2: Use a for loop to print each name
    for (let i = 0; i < colleagues.length; i++) {
        console.log(colleagues[i]);

        // Step 3: if, else if, else statement
        if (colleagues[i] === "Ama") {
            console.log("Ama is a team leader");
        } else if (colleagues[i] === "Kofi") {
            console.log("Kofi is a developer");
        } else {
            console.log(colleagues[i] + " is a team member");
        }
    }