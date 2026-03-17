from .models import User
from . import db


def get_all_users_service():
    users = User.query.all()

    return [
        {"id": u.id, "name": u.name, "age": u.age}
        for u in users
    ]


def validate_user_data_service(name, age_text):
    name = name.strip()
    age_text = age_text.strip()

    if not name:
        return "Name is required", None, None

    if not name.isalpha():
        return "Name must contain only letters", None, None

    if len(name) < 2:
        return "Name must be at least 2 characters long", None, None

    if len(name) > 20:
        return "Name must be at most 20 characters long", None, None

    try:
        age = int(age_text)
    except ValueError:
        return "Age must be a number", None, None

    if age < 0 or age > 120:
        return "Age must be between 0 and 120", None, None

    return None, name, age


def add_user_service(name, age):
    user = User(
        name=name,
        age=age
    )
    db.session.add(user)
    db.session.commit()

    return {
        "id": user.id,
        "name": user.name,
        "age": user.age
    }


def delete_user_service(user_id):

    user = User.query.get(user_id)

    if user:
        db.session.delete(user)
        db.session.commit()


def update_user_service(user_id, name, age):
    user = User.query.get(user_id)

    if user:
        user.name = name
        user.age = age

        db.session.commit()

        return True
    return False


def get_user_by_id_service(user_id):
    return User.query.get(user_id)


def update_user_by_id_service(user_id, name, age):
    user = User.query.get(user_id)

    if user:
        user.name = name
        user.age = age

        db.session.commit()

        return True
    return False
