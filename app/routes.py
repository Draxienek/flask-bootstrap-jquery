from flask import Blueprint, render_template, jsonify, request, abort
from .services import add_user_service, delete_user_service, get_all_users_service, validate_user_data_service, update_user_by_id_service

main = Blueprint("main", __name__)


@main.route("/")
def home():
    return render_template("index.html")


@main.route("/users")
def get_users():
    if not request.headers.get("X-Requested-With") == "XMLHttpRequest":
        abort(404)

    return jsonify({"users": get_all_users_service()})


@main.route("/delete-user/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    delete_user_service(user_id)
    return jsonify({"success": True})


@main.route("/add-user", methods=["POST"])
def add_user():
    name = request.form.get("name", "")
    age_text = request.form.get("age", "")

    error, clean_name, age = validate_user_data_service(name, age_text)

    if error:
        return jsonify({"success": False, "error": error}), 400

    new_user = add_user_service(clean_name, age)

    return jsonify({
        "success": True,
        "user": new_user
    })


@main.route("/update-user/<int:user_id>", methods=["PUT"])
def update_user(user_id):
    name = request.form.get("name", "")
    age_text = request.form.get("age", "")

    error, clean_name, age = validate_user_data_service(name, age_text)

    if error:
        return jsonify({"success": False, "error": error}), 400

    updated = update_user_by_id_service(user_id, clean_name, age)

    if not updated:
        return jsonify({"success": False, "error": "User not found"}), 404

    return jsonify({"success": True})


@main.app_errorhandler(404)
def page_not_found(error):
    return render_template("404.html"), 404


@main.app_errorhandler(500)
def internal_error(error):
    return render_template("500.html"), 500


@main.route("/error-test")
def error_test():
    1 / 0
