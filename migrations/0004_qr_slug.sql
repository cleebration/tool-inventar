-- Auftrag 338: umleitbare QR-Codes (qr-dienst, go.cleebration.com) für Gegenstände und Orte.
-- Der Slug wird erst beim ersten Drucken/Anzeigen des QR vergeben; NULL = noch kein Code (alter Weg: Tool-Adresse im QR).
ALTER TABLE gegenstaende ADD COLUMN qr_slug TEXT;
ALTER TABLE orte ADD COLUMN qr_slug TEXT;
