@echo off
echo ========================================================
echo = Lancement de l'application RH Manager                =
echo ========================================================
echo.

echo [1/2] Lancement du Backend (Spring Boot)...
cd backend
start "RH Manager Backend" cmd /k "mvnw.cmd spring-boot:run"
cd ..

echo [2/2] Lancement du Frontend (Angular)...
cd frontend
start "RH Manager Frontend" cmd /k "npx -y @angular/cli@17 serve --open"
cd ..

echo.
echo ========================================================
echo = L'application se lance dans deux fenetres separees ! =
echo = Le navigateur va s'ouvrir automatiquement.           =
echo = Ne fermez pas les deux nouvelles fenetres noires.    =
echo ========================================================
echo.
pause
