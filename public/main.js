// requiring electron
const electron = require("electron");

// other requires
const path = require("path");
const is_dev = require("electron-is-dev");
const platform = process.platform;

// global variables/constants
const port = 3000;

// setting up electron
const { app, BrowserWindow } = electron;


// run on ready
app.on("ready", () => 
{
    const main_window = new BrowserWindow({
        width: 800,
        height: 550,
        resizable: false,
        webPreferences: {
            nodeIntegration: true
        }
    });

    main_window.loadURL((is_dev) ? `http://localhost:${port}` : `file://${path.join(__dirname, "../build/index.html")}`);
});