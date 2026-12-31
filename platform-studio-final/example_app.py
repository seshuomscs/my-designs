"""Try Platform Studio on your own computer.

    pip install flask pyyaml
    python example_app.py

Then open http://localhost:8000/platform-studio
In your real app, copy the three routes below.
"""
from flask import Flask, Response, render_template
from systems import studio

app = Flask(__name__)


@app.route("/platform-studio")
def platform_studio():
    # Replace "Alex" with the first name of the person who is signed in.
    return render_template("platform_studio.html", user_name="Alex")


@app.route("/platform-studio/systems.js")
def platform_studio_systems():
    # The systems and their architecture, read from the config folder. Always up to date.
    return Response(studio.script(), mimetype="text/javascript", headers={"Cache-Control": "no-store"})


@app.route("/platform-studio/check")
def platform_studio_check():
    # Open this after editing a config file. It says what to fix, in plain words.
    return Response(studio.report(), mimetype="text/plain", headers={"Cache-Control": "no-store"})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=8000)
