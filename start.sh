#!/bin/bash
# Script per avviare Pokémon Gays garantendo l'ambiente Linux nativo
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

if ! command -v nvm &> /dev/null; then
    echo "NVM non trovato, tento di caricarlo..."
fi

nvm use 20
npm run dev
