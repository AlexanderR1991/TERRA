# Gizeh 01 · Was überlebt im Höhenraster?

## Beobachtung

Der Ausschnitt umfasst 180 × 180 Höhenwerte. Bei näherungsweise 26,81 m Abstand in Ost-West-Richtung und 30,79 m in Nord-Süd-Richtung entspricht das rund 27 km². Je größer die gesuchte Form, desto mehr Randfläche entfällt. Wir werten nur vollständige Messfenster aus.

| Gesuchte Seitenlänge | Geprüfte Mittelpunkte | Fläche der Mittelpunkte | Auffällige Rasterzellen | Gruppen |
| ---: | ---: | ---: | ---: | ---: |
| 300 m | 27 224 | 22,5 km² | 3 | 2 |
| 360 m | 25 920 | 21,4 km² | 5 | 2 |
| 450 m | 24 332 | 20,1 km² | 0 | 0 |
| 600 m | 21 900 | 18,1 km² | 0 | 0 |
| 750 m | 19 312 | 15,9 km² | 0 | 0 |
| 900 m | 17 152 | 14,2 km² | 0 | 0 |

Die beiden ersten Zeilen teilen sich eine Stelle südlich von Cheops. Eine weitere liegt nordwestlich davon. Die vierte Markierung liegt bei Cheops selbst. Sein vermessener Grundriss ist rund 230 m breit, obwohl hier das 300-m-Muster anschlägt. Die Breite des Suchmusters ist also keine Messung der Bauwerksgröße.

Der Versuch deckt ein kleines Gebiet ab. Ein Raster zeigt nur die heutige Oberfläche. Aus einem schwachen Signal lassen sich weder Alter und Material noch die ursprüngliche Höhe bestimmen.

## Wie deutlich hebt sich die Form ab?

Wir beginnen am höchsten Rasterpunkt im Umkreis von 110 m um die jeweilige Markierung. Von dort suchen wir einen Weg bis mindestens 300 m Abstand von der Markierung, auf dem wir möglichst wenig Höhe verlieren. Als Höhenverlust zählen wir den Unterschied zwischen dem Start und dem tiefsten Punkt dieses Wegs.

| Markierung | Geringster Höhenverlust im Raster |
| --- | ---: |
| Südlich von Cheops, bei beiden Suchbreiten | 5 m |
| Nordwestlich von Cheops | 6 m |
| Cheops zum Vergleich | 42 m |

Das Maß beschreibt den Übergang zum umliegenden Gelände. Die 42 m sind keine Schätzung der Bauwerkshöhe. Dass sich ein Hügel nur schwach abhebt, schließt menschliche Eingriffe nicht aus.

## Was als Treffer zählt

1. Für jede Breite B verwenden wir ein kreisförmiges Fenster mit Radius 0,8 B. Eine lokale Ebene entfernt die mittlere Geländeneigung.
2. Wir vergleichen 18 quadratische Muster mit 20 runden Gegenproben. Sechs Drehungen im Abstand von 15° kombinieren wir mit drei Profilen, von der vollen Spitze bis zum breiten Plateau. Die runden Formen umfassen Kegel, Kegelstümpfe und Glockenkurven mit fünf Breiten.
3. Das quadratische Muster muss mindestens 0,75 Korrelation, 5 m angepasste Höhe und 0,02 Vorsprung beim erklärten Varianzanteil gegenüber der besten runden Form erreichen. Das sind gewählte Schwellen, keine statistischen Signifikanzniveaus.
4. Pro Breite behält die Suche das stärkste Signal im Umkreis einer halben Seitenlänge. Die Auswertung zählt zusammenhängende Verdachtsfälle deshalb nur näherungsweise. Dieselbe Stelle kann bei mehreren Breiten erscheinen.

## Modellversuch

Aus dem feineren 2-m-Höhenmodell schneiden wir eine 230,36 m breite quadratische Fläche um Cheops aus. Der Mittelpunkt liegt nahe dem vermessenen Gipfelmast. Das Profil steigt zwischen den Rasterhöhen 60 und 120 m linear von 0 auf 1. Höhere Werte bilden ein Plateau. Fehlende Werte der Vorlage tragen nichts zum Zusatzsignal bei.

Das Profil wird auf 450 m verbreitert, gedreht, innerhalb einer Rasterzelle verschoben und mit neun gewichteten Abtastpunkten geglättet. Wir addieren es mit verschiedenen Amplituden zu 100 Geländeausschnitten auf einem 10 × 10-Gitter. Der Startwert 1297 hält Drehungen und Verschiebungen für alle drei Formen identisch. Als Kontrollen dienen ein runder Stumpf mit gleicher Grundfläche und ein idealer quadratischer Stumpf. Bei 0 m bleibt der Untergrund unverändert.

Der Test kennt die Breite und den nächstgelegenen Rasterpunkt. Die Ausschnitte überlappen sich teilweise. Daher sind die 100 Fälle weder unabhängige Stichproben noch eine blinde Suche. Eine echte Erosionssimulation müsste unter anderem Abfluss, Material und Ablagerung berücksichtigen.

## Daten und Einordnung

- CNES, CARS · [SRTM-Ausschnitt bei Gizeh](https://github.com/CNES/cars/blob/0bfcdf0491a6fbb286606ab21399d65c921792dd/tests/data/input/phr_gizeh/srtm_dir/N29E031_KHEOPS.tif) und [feineres Oberflächenmodell](https://github.com/CNES/cars/blob/0bfcdf0491a6fbb286606ab21399d65c921792dd/tests/data/ref_output/dsm_test_surface_modeling_gizeh_res4.tif). Die Dateien stammen aus dem Testbestand von CARS. Das Skript prüft ihre Größe und Git-Objekt-ID.
- Ancient Egypt Research Associates · [Seitenlängen der Cheops-Pyramide](https://www.aeraweb.org/wp-content/uploads/2009/09/AERAgram_16-2.pdf#page=10) und [Vermessung am Gipfel](https://www.aeraweb.org/wp-content/uploads/2019/10/AG19_1.pdf#page=19).
- Inomata et al. (2020) · [Aguada Fénix](https://doi.org/10.1038/s41586-020-2343-4). Flugzeug-LiDAR und Ausgrabungen belegten dort eine 1 400 m lange und 10 bis 15 m hohe Plattform. Das ist ein Beispiel für schwaches Relief, keine Bestätigung unserer Suche nach Pyramiden.
