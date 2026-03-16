$(document).ready(function () {
    loadUsers();

    $("#user-form").on("submit", function (event) {

        event.preventDefault();

        const name = $("#name").val();
        const age = $("#age").val();

        setLoadingState(true);

        $.ajax({
            url: "/add-user",
            method: "POST",
            data: {
                name: name,
                age: age
            },
            success: function (response) {

                showAlert("User added successfully!", "success");

                loadUsers();

                $("#name").val("");
                $("#age").val("");

            },

            error: function (xhr) {
                const response = xhr.responseJSON;
                if (response && response.error) {
                    showAlert(response.error, "danger");
                }
                else {
                    showAlert("Something went wrong", "danger");
                }
            },

            complete: function () {
                setLoadingState(false);
            }
        });

    });

});

function loadUsers() {
    $.ajax({
        url: "/users",
        mehtod: "GET",
        success: function (response) {
            renderUsers(response.users);
        },
        error: function () {
            showAlert("could not load users.", "danger")
        }
    });
}

function renderUsers(users) {
    $("#user-list").html("");

    for (const user of users) {
        if (user.age >= 18) {
            $("#user-list").append(
                `<li class="list-group-item d-flex justify-content-between align-items-center">
                    ${user.name} (${user.age})
                    <button class="btn btn-danger btn-sm delete-btn" data-id="${user.id}">
                        Delete
                    </button>
                </li>`
            );
        }
    }
}

function showAlert(message, type) {
    $("#alert-container").html(
        `<div class="alert alert-${type} mt-3">${message}</div>`
    );

    setTimeout(function () {
        $("#alert-container").html("");
    }, 3000);
}

function setLoadingState(isLoading) {
    if (isLoading) {
        $("#submit-btn").prop("disabled", true);
        $("#submit-btn").text("Adding...");
    } else {
        $("#submit-btn").prop("disabled", false);
        $("#submit-btn").text("Add user");
    }
}

$(document).on("click", ".delete-btn", function () {
    const userId = $(this).data("id");

    $.ajax({
        url: `/delete-user/${userId}`,
        method: "DELETE",
        success: function () {
            showAlert("User deleted", "warning");
            loadUsers();
        },
        error: function () {
            showAlert("Could not delete user", "danger");
        }
    });
});