$(document).ready(function () {
    loadUsers();

    $("#user-form").on("submit", function (event) {
        event.preventDefault();

        const name = $("#name").val();
        const age = $("#age").val();

        setLoadingState(true);

        createUser(name, age)
            .done(function () {
                showAlert("User added succesfully!", "success");
                loadUsers();

                $("#name").val("");
                $("#age").val("");
            })
            .fail(function (xhr) {
                const response = xhr.responseJSON;

                if (response && response.error) {
                    showAlert(response.error, "danger");
                } else {
                    showAlert("Something went wrong.", "danger");
                }
            })
            .always(function () {
                setLoadingState(false);
            });
    });
})

function loadUsers() {
    fetchUsers()
        .done(function (response) {
            renderUsers(response.users);
        })
        .fail(function () {
            showAlert("could not load users.", "danger")
        });
}

$(document).on("click", ".delete-btn", function () {
    const userId = $(this).data("id");

    deleteUser(userId)
        .done(function () {
            showAlert("User deleted", "warning");
            loadUsers();
        })
        .fail(function () {
            showAlert("Could not delete user.", "danger");
        });
});

$(document).on("click", ".edit-btn", function () {
    const userId = $(this).data("id");
    const user = getUserFromCache(userId);

    if (user) {
        openEditModal(user);
    }
});

$("#save-edit").on("click", function () {
    const id = $("#edit-id").val();
    const name = $("#edit-name").val();
    const age = $("#edit-age").val();

    updateUser(id, name, age)
        .done(function () {
            showAlert("User updated", "success");
            loadUsers();
            closeEditModal();
        })
        .fail(function (xhr) {
            const response = xhr.responseJSON;
            if (response && response.error) {
                showAlertModal(response.error, "danger");

            } else {
                showAlertModal("Update failed", "danger");
            }
        });
});
