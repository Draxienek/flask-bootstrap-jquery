from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    users =[
        {"name":"Anna","age":17},
        {"name":"Tom","age":25},
        {"name":"Kate","age":19},

    ]


    return render_template("index.html", users=users)


if __name__ == "__main__":
    app.run(debug=True)