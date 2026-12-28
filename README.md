# TERRA

**Wie viel von einer Pyramide bleibt im Höhenmodell erkennbar, wenn die Spitze fehlt?**

TERRA sucht auf der Erde nach schwachen geometrischen Spuren im Gelände. Bekannte Bauwerke dienen als Vergleich. Für jede auffällige Form prüfen wir, ob sich die Höhen auch durch einen gewöhnlichen Hügel erklären lassen.

## Gizeh · Versuch 01

Im ersten Suchlauf fielen neben Cheops zwei flache Geländeformen auf. Sie gehen nach nur 5 bzw. 6 m Höhenverlust in die Umgebung über. Bei Cheops sind es im selben Raster 42 m. **Keine der beiden liefert einen belastbaren Hinweis auf eine größere Pyramide.**

Wie leicht wir etwas übersehen, zeigt der zweite Teil des Versuchs. Wir haben eine abgeflachte, auf 450 m verbreiterte Form aus dem Cheops-Höhenmodell an 100 Stellen rechnerisch in das Gelände gesetzt. Der Test kannte die Lage und Breite. Nur die Ausrichtung und die Lage innerhalb der Rasterzelle variierten.

| Simulierte Resthöhe | Cheops-Modell erkannt | Runder Hügel fälschlich als eckig gewertet |
| ---: | ---: | ---: |
| 5 m | 0 von 100 | 1 von 100 |
| 10 m | 9 von 100 | 1 von 100 |
| 20 m | 36 von 100 | 1 von 100 |
| 40 m | 60 von 100 | 0 von 100 |
| 80 m | 73 von 100 | 0 von 100 |

Die Zahlen gelten für diesen Ausschnitt und diese Modellannahmen. Sie sagen weder aus, wie viele Pyramiden es gab, noch wie wahrscheinlich ein einzelner Fund ist.

[Messprotokoll und Quellen](research/gizeh-01.md) · [Referenzwerte](results/gizeh-01.json)

## Selbst prüfen

Mit Node.js ab Version 22 im Projektverzeichnis ausführen. Es sind keine zusätzlichen Pakete nötig.

```sh
node gizeh.mjs
```

Der Lauf lädt zwei fest versionierte Höhenraster von CNES, prüft die Eingaben und vergleicht seine Ergebnisse mit den Referenzwerten. Rohdaten bleiben im Arbeitsspeicher. Verwandte Projekte sind [GIZA](https://github.com/AlexanderR1991/GIZA) und [VENUS](https://github.com/AlexanderR1991/VENUS).

## Nächste Frage

Wie häufig erkennt dieselbe Methode bekannte, stark verwitterte Bauwerke, wenn ihre Standorte bei der Suche verborgen bleiben? Dafür brauchen wir ein zweites Gebiet, unabhängige Höhendaten und Vergleichsflächen ohne bekannte Bauwerke.
