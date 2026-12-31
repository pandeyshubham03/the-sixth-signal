"""Serve The Sixth Signal from a local, self-contained web component."""
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="The Sixth Signal | The Competency Lab", layout="wide",
                   initial_sidebar_state="collapsed")
st.markdown("""
<style>
[data-testid="stHeader"],[data-testid="stToolbar"] {display:none}
[data-testid="stMainBlockContainer"] {padding:0!important;max-width:none}
[data-testid="stAppViewContainer"],.stApp {background:#061827}
iframe[title*="sixth_signal"],iframe[data-testid="stCustomComponentV1"] {
  width:100%!important;height:100vh!important;height:100dvh!important;border:none;display:block
}
div[data-testid="stVerticalBlock"] {gap:0}
</style>
""", unsafe_allow_html=True)
game = components.declare_component("sixth_signal", path=str(Path(__file__).resolve().parent / "game"))
game(key="sixth_signal_v9", default=None)
