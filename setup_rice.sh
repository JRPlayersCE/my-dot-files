#!/bin/bash

echo 'Ricing, wait...'

cp -f .rice/.bashrc ~/
cp -rf .rice/.config/* ~/.config/

rm -rf ~/Imagens/Wallpapers
cp -rf .rice/Wallpapers ~/Imagens/Wallpapers

cp -rf .rice/.local/* ~/.local/
mkdir -p ~/.icons
sudo cp -rf .rice/.icons/* ~/.icons/

dconf load /org/cinnamon/ < ~/.rice/.config/cinnamon/cinnamon-settings.ini

echo 'The Rice is done!'
