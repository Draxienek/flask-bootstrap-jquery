function fetchUsers() {
    return $.ajax({
        url: "/users",
        method: "GET"
    });
}

function createUser(name, age) {
    return $.ajax({
        url: "/add-user",
        method: "POST",
        data: {
            name: name,
            age: age
        }
    });
}

function deleteUser(userId) {
    return $.ajax({
        url: `/delete-user/${userId}`,
        method: "DELETE"
    });
}

function updateUser(userId, name, age) {
    return $.ajax({
        url: `/update-user/${userId}`,
        method: "PUT",
        data: {
            name: name,
            age: age
        }
    });
}