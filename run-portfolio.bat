@echo off
setlocal EnableExtensions

cd /d "%~dp0"

set "MODE=dev"
set "PORT=3000"
set "OPEN_BROWSER=0"

:parse_args
if "%~1"=="" goto after_args
if /I "%~1"=="static" (
  set "MODE=static"
) else if /I "%~1"=="dev" (
  set "MODE=dev"
) else if /I "%~1"=="--open" (
  set "OPEN_BROWSER=1"
) else if /I "%~1"=="-open" (
  set "OPEN_BROWSER=1"
) else (
  set "PORT=%~1"
)
shift
goto parse_args

:after_args
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is required but was not found on PATH.
  exit /b 1
)

if not exist "node_modules" (
  echo Installing project dependencies...
  call npm install
  if errorlevel 1 exit /b 1
)

if "%OPEN_BROWSER%"=="1" (
  start "" "http://localhost:%PORT%"
)

if /I "%MODE%"=="static" (
  echo Building static bundle into out\ ...
  call npm run build
  if errorlevel 1 exit /b 1
  echo Serving static build at http://localhost:%PORT%
  call npx --yes serve out -l %PORT%
) else (
  echo Starting Next.js portfolio at http://localhost:%PORT%
  call npx next dev --turbopack -p %PORT%
)

endlocal
