Proyecto de Automatización con Playwright y Cucumber

Este proyecto implementa pruebas automatizadas utilizando Playwright junto con Cucumber (BDD) y TypeScript.
Permite escribir escenarios de prueba en lenguaje natural (.feature) y ejecutarlos en navegadores reales de manera rápida y estructurada.

En el siguiente proyecto se trabaja en la automatización de funcionalides como ordenes de compra e inventrio de la aplicación petstore, certificando así unas de sus principales funcionaliedades.

Requisitos previos

    Antes de ejecutar el proyecto, asegúrate de tener instalado:

    Node.js (versión LTS o la más reciente).
    Verifica la instalación ejecutando:
    node -v
    npm -v

    Visual Studio Code (VSCode) como editor de código recomendado.

Configuración del entorno
    
    Extensiones recomendadas para VSCode

    Dentro de Visual Studio Code, instala los siguientes plugins para mejorar la experiencia de desarrollo:

    - Playwright Test for VSCode: Permite ejecutar y depurar pruebas de Playwright directamente desde el editor.
    - Cucumber (Gherkin) Full Support: Ofrece resaltado de sintaxis, autocompletado y soporte para archivos .feature.

Instalación de dependencias

    Una vez clonado el repositorio, ejecuta el siguiente comando para instalar todas las dependencias del   proyecto: npm install

Dependencias principales para Cucumber + TypeScript
    Si configuras el proyecto desde cero, instala las siguientes librerías:
    npm install --save-dev @cucumber/cucumber ts-node typescript

Reportería
    Para generar reportes visuales de los resultados de las pruebas se utiliza cucumber-html-reporter.
    Instálalo con: npm install --save-dev cucumber-html-reporter

Ejecución de pruebas

    Para ejecutar las pruebas de forma local: npm run test


Generación de reporte HTML

    Una vez ejecutadas las pruebas, genera el reporte visual con: npm run report
    El reporte se genera normalmente dentro de la carpeta reports/ o la que hayas configurado en tu script.