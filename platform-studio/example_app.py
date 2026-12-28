"""Try Platform Studio on your own computer.

    pip install flask
    python example_app.py

Then open http://localhost:8000/platform-studio
In your real app, copy only the route below.
"""
from flask import Flask, render_template

app = Flask(__name__)


@app.route("/platform-studio")
def platform_studio():
    # Replace "Seshu" with the first name of the person who is signed in.
    return render_template("platform_studio.html", user_name="Seshu")


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000)
