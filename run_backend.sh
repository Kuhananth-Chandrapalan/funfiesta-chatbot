#!/bin/bash
# Run from project root. Uses backend/Models/app.py and backend/requirements.txt.
cd "$(dirname "$0")/backend/Models"
exec python3 app.py
