echo "Installing all pacman packages..."
sudo pacman -S --needed --noconfirm - < ~/.rice/pacman_pkgs.txt

echo "Installing all AUR packages..."
yay -S --needed --noconfirm --answerclean None --answerdiff None - < ~/.rice/aur_pkgs.txt

echo "Installing all Flatpak packages..."
xargs flatpak install -y --system < ~/.rice/flatpaks.txt
