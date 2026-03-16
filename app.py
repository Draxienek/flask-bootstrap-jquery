from flask import Flask, render_template, request, jsonify
# import time
app = Flask(__name__)

users = [
    {"id": 1, "name": "Anna", "age": 17},
    {"id": 2, "name": "Tom", "age": 25},
    {"id": 3, "name": "Kate", "age": 19}
]


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/users")
def get_users():
    return jsonify({"users": users})


@app.route("/delete-user/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    global users

    users = [user for user in users if user["id"] != user_id]

    return jsonify({"succes": True})


@app.route("/add-user", methods=["POST"])
def add_user():

    # time.sleep(1)

    name = request.form.get("name", "").strip()
    age_text = request.form.get("age", "").strip()

    # validation
    if not name:
        return jsonify({"success": False, "error": "Name is required"}), 400

    if not name.isalpha():
        return jsonify({"success": False, "error": "Name must contain only letters"}), 400

    try:
        age = int(age_text)
    except ValueError:
        return jsonify({"success": False, "error": "Age must be a number"}), 400

    if age < 0 or age > 120:
        return jsonify({"success": False, "error": "Age must be between 0 and 120"}), 400

    new_user = {
        "id": len(users) + 1,
        "name": name,
        "age": age
    }

    users.append(new_user)

    return jsonify({
        "success": True,
        "user": new_user
    })


if __name__ == "__main__":
    app.run(debug=True)
