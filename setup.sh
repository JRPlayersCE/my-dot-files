#!/bin/bash

echo 'Ricing, wait...'

cp -rf .rice/.config/* ~/.config/

rm -rf ~/Imagens/Wallpapers
cp -rf .rice/Wallpapers ~/Imagens/Wallpapers

echo 'The Rice is done!'
