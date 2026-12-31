# The Sixth Signal
The Competency Lab • Five-world assessment pilot

Run with Python 3.12 from the repository root.

    python -m pip install -r requirements.txt
    python -m streamlit run streamlit_app.py

For Streamlit Community Cloud use branch `main`, entry point `streamlit_app.py` and Python 3.12. Keep the game directory alongside the Python file.

Glasswake, Skyreach, Sunvault, Verdant and Frostline each have 50 decisions. Scored mode generates a local PDF. Story mode skips scoring. Saves stay in the player's browser and are separate by site origin. The scoring code and media are delivered to players' browsers. The scores are experimental and have not been validated for employment decisions.

Source build bd1d0b60645076b408cc78191f48c517c2d332e1. The Streamlit wrapper adds a local component bridge. The packaged jsPDF license is in game/pdf-license.txt.
