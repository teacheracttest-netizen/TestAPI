async function getUsers() {

    alert("Button is working!");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const users = await response.json();

        console.log(users);

        let output = "";

        users.forEach(user => {

            output += `
                <div class="user-card">
                    <h2>${user.name}</h2>
                    <p>Email: ${user.email}</p>
                    <p>City: ${user.address.city}</p>
                    <p>Company: ${user.company.name}</p>
                </div>
            `;

        });

        document.getElementById("user").innerHTML = output;

    } catch (error) {

        console.log("Error:", error);
        alert("Something went wrong!");

    }
}