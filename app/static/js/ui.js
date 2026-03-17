let usersCache = [];

const editModal = new bootstrap.Modal(document.getElementById("editModal"));

function setUsersCache(users) {
    usersCache = users;
}

function getUserFromCache(userId) {
    return usersCache.find(user => user.id === Number(userId));
}

function renderUsers(users) {
    setUsersCache(users);

    $("#user-list").html("");

    for (const user of users) {
        if (user.age >= 18) {
            $("#user-list").append(`
              <li class="list-group-item d-flex justify-content-between align-items-center">
              ${user.name} (${user.age})
              
                <div>
                    <button class="btn btn-warning btn-sm edit-btn" data-id="${user.id}">
                         Edit
                     </button>

                     <button class="btn btn-danger btn-sm delete-btn" data-id="${user.id}">
                         Delete
                     </button>
                </div>
              </li>
                `);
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

function showAlertModal(message, type) {
    $("#alert-container-modal").html(
        `<div class="alert alert-${type} mt-3">${message}</div>`
    );

    setTimeout(function () {
        $("#alert-container-modal").html("");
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

function openEditModal(user) {
    $("#edit-id").val(user.id);
    $("#edit-name").val(user.name);
    $("#edit-age").val(user.age);

    editModal.show();
}

function closeEditModal() {
    editModal.hide();
}