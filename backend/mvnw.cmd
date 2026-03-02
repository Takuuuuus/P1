@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.
@REM Maven start up batch script
@REM ----------------------------------------------------------------------------

@REM Begin all REM://
@echo off

set MAVEN_PROJECTBASEDIR=%~dp0
set MAVEN_OPTS=-Xmx512m

@REM Force JDK 21 for Lombok compatibility
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-21.0.10.7-hotspot"
set "PATH=%JAVA_HOME%\bin;%PATH%"

@REM First try to use mvn from PATH
where mvn >nul 2>nul
if %ERRORLEVEL% equ 0 (
    mvn %*
    goto :eof
)

@REM Download Maven distribution
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6
set MVN_CMD=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6\bin\mvn.cmd
set MVN_ZIP=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6.zip

if not exist "%MVN_CMD%" (
    echo Downloading Maven 3.9.6...
    mkdir "%USERPROFILE%\.m2\wrapper\dists" 2>nul
    powershell -NoProfile -ExecutionPolicy Bypass -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip' -OutFile '%MVN_ZIP%'}"
    echo Extracting Maven...
    powershell -NoProfile -ExecutionPolicy Bypass -Command "& {Expand-Archive -Path '%MVN_ZIP%' -DestinationPath '%USERPROFILE%\.m2\wrapper\dists' -Force}"
    del "%MVN_ZIP%"
)

set PATH=%MAVEN_HOME%\bin;%PATH%
call mvn %*
