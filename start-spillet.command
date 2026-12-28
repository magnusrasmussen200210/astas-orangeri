#!/bin/sh
# Dobbeltklik for at spille. Luk vinduet for at stoppe.
cd "$(dirname "$0")" || exit 1
exec python3 vaerktoej/server.py --aabn "$@"
