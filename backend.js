/*
1. Starte die MQTT Verbindung bzw. checke ob der Server läuft und wenn nicht starte ihn
2. Starte die Rest API für Daten austausch und aktion handling


*/

const logger = require('./logger.js')

logger.info("Webserver startet")
logger.debug("Konfig geladen")
logger.error("MQTT Verbindung fehlgeschlagen")

console.log("Backend ✅")