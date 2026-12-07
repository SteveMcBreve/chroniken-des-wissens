/* Eigene Lerninhalte, ohne externe Abhängigkeiten. Neue Kapitel hier ergänzen. */
(function(){
'use strict';
const chapters=[
{id:'grundlagen',name:'Die Sprache der Gleichungen',subtitle:'Was ist ein LGS und wozu braucht man zwei Hinweise?',icon:'◇',minutes:9,
 objectives:['Unbekannte und Gleichungen verstehen','Eine Lösung durch Einsetzen überprüfen','Lineare von nichtlinearen Gleichungen unterscheiden'],
 analogy:'Detektivrätsel: Jede Gleichung ist ein Hinweis. Erst beide Hinweise zusammen verraten das gesuchte Zahlenpaar.',
 sections:[
 {title:'Ein Rätsel mit zwei Unbekannten',text:'Stell dir vor, du möchtest zwei geheime Zahlen finden. Zusammen ergeben sie 10. Das allein reicht noch nicht: Es könnten 1 und 9, 3 und 7 oder 4 und 6 sein. Der zweite Hinweis lautet: Die erste Zahl ist um 2 größer. Nun bleibt genau ein Zahlenpaar übrig.',formula:'x + y = 10\nx − y = 2'},
 {title:'Was bedeuten die Buchstaben?',text:'x und y sind Variablen, also Platzhalter für noch unbekannte Zahlen. In einem linearen Gleichungssystem (LGS) mit zwei Variablen suchen wir Werte für x und y, die gleichzeitig beide Gleichungen erfüllen.',formula:'x = 6,  y = 4'},
 {title:'Die Probe',text:'Eine Rechnung ist erst sicher, wenn dein Ergebnis in BEIDEN ursprünglichen Gleichungen stimmt. Hier gilt: 6 + 4 = 10 und 6 − 4 = 2. Deshalb ist (6 | 4) die richtige Lösung.',formula:'L = {(6 | 4)}'},
 {title:'Was heißt linear?',text:'Eine lineare Gleichung enthält x und y nur in der ersten Potenz. Beispiele sind 2x + 3y = 7 und y = 4x − 2. Bei x² oder x·y ist die Gleichung nicht mehr linear.'}],
 example:{title:'Das Detektivrätsel lösen',steps:['I:  x + y = 10','II: x − y = 2','Beide Gleichungen addieren: 2x = 12','Also x = 6. Dann y = 10 − 6 = 4.','Probe: 6 + 4 = 10 und 6 − 4 = 2. ✓']},
 mnemonic:'Zwei Gleichungen = zwei Hinweise. Eine Lösung muss zu beiden passen.',pitfall:'Ein passender Wert für nur eine Gleichung beweist noch nicht, dass die Lösung richtig ist.'},
{id:'gleichsetzen',name:'Gleichsetzungsverfahren',subtitle:'Zwei Aussagen, ein gemeinsamer Wert',icon:'＝',minutes:12,
 objectives:['Beide Gleichungen nach derselben Variablen auflösen','Zwei Ausdrücke korrekt gleichsetzen','Die zweite Variable und die Probe berechnen'],
 analogy:'Mode-Drama: Zwei Freundinnen behaupten, denselben Kleiderpreis auf unterschiedliche Arten ausgerechnet zu haben. Ihre Preisformeln müssen gleich sein.',
 sections:[
 {title:'Wann ist Gleichsetzen sinnvoll?',text:'Wenn beide Gleichungen bereits mit „y = ...“ beginnen oder sich leicht so umstellen lassen, ist das Gleichsetzungsverfahren eine gute Wahl.',formula:'y = 3x + 2\ny = x + 8'},
 {title:'Gleichsetzen',text:'Da links in beiden Gleichungen derselbe Wert y steht, müssen auch die rechten Seiten gleich sein. Jetzt bleibt nur x als Unbekannte übrig.',formula:'3x + 2 = x + 8'},
 {title:'Berechnen und rückwärts einsetzen',text:'Wir rechnen x = 3 aus und setzen diesen Wert in eine der beiden ursprünglichen Gleichungen ein. Dann ergibt sich y = 11. Am Ende prüfen wir beide Gleichungen.',formula:'2x = 6  →  x = 3\ny = 3 + 8 = 11'},
 {title:'Wenn die Variablen noch nicht allein stehen',text:'Bei x + y = 7 stellt man beispielsweise nach y um: y = 7 − x. In 2x − y = 5 bringt man das −y zuerst auf die andere Seite: y = 2x − 5. Diese beiden rechten Seiten kannst du dann gleichsetzen.'}],
 example:{title:'Ein kompletter Rechenweg',steps:['I:  x + y = 7 → y = 7 − x','II: 2x − y = 5 → y = 2x − 5','Gleichsetzen: 7 − x = 2x − 5','12 = 3x → x = 4','Einsetzen: y = 7 − 4 = 3','Probe in beiden Ausgangsgleichungen. ✓']},
 mnemonic:'Dasselbe y? Dann rechte Seite = rechte Seite.',pitfall:'Du musst nach derselben Variablen umstellen, also z. B. zweimal nach y, nicht einmal nach x und einmal nach y.'},
{id:'addieren',name:'Additionsverfahren',subtitle:'Eine Unbekannte verschwindet',icon:'＋',minutes:13,
 objectives:['Gleichungen addieren oder subtrahieren','Gleichungen vollständig multiplizieren','Die ausgeschaltete Variable zurückberechnen'],
 analogy:'Shopping-Rechnungen: Wenn in zwei Einkaufstüten dieselben Haarspangen stecken, ziehst du die Gesamtkosten voneinander ab. Der gemeinsame Teil fällt weg.',
 sections:[
 {title:'Eine Variable wegzaubern',text:'Haben zwei Gleichungen +y und −y, kannst du sie addieren. Denn y − y = 0. So bleibt nur die andere Unbekannte stehen.',formula:'x + y = 9\nx − y = 1\n──────────\n2x = 10'},
 {title:'Gleiche Vorzeichen? Subtrahieren!',text:'Steht in beiden Gleichungen +2x, kannst du die eine Gleichung von der anderen abziehen. Wichtig: Subtrahiere die GANZE Gleichung einschließlich aller Vorzeichen.',formula:'2x + 3y = 14\n2x − y = 6\n──────────\n4y = 8'},
 {title:'Vorher passend multiplizieren',text:'Die Koeffizienten von y sind manchmal noch nicht passend: beispielsweise +3y und −2y. Multipliziere dann die erste Gleichung mit 2 und die zweite mit 3. So entstehen +6y und −6y.',formula:'2x + 3y = 13   | ·2\n3x − 2y = 0    | ·3\n──────────────\n4x + 6y = 26\n9x − 6y = 0'},
 {title:'Danach: rückwärts einsetzen',text:'Die Addition ergibt 13x = 26, also x = 2. Setze x = 2 in 2x + 3y = 13 ein: 4 + 3y = 13, daher y = 3. Immer die Probe machen.'}],
 example:{title:'Prellball-Punkte addieren',steps:['I:  x + y = 34  (beide Teams zusammen)','II: y − x = 6  (Team A hat 6 Punkte mehr)','Addieren: 2y = 40','y = 20 (Team A)','x = 34 − 20 = 14 (Team B)','Probe: 20 + 14 = 34 und 20 − 14 = 6. ✓']},
 mnemonic:'Entgegengesetzte Vorzeichen → addieren. Gleiche Vorzeichen → subtrahieren.',pitfall:'Beim Multiplizieren MUSST du jede Zahl und jeden Term auf beiden Seiten mitmultiplizieren.'},
{id:'einsetzen',name:'Einsetzungsverfahren',subtitle:'Ein Puzzleteil ersetzt das andere',icon:'↳',minutes:11,
 objectives:['Eine Variable isolieren','Ausdrücke mit Klammern einsetzen','Die Lösung berechnen und überprüfen'],
 analogy:'Prellball: Du weißt, dass Team A sechs Punkte mehr als Team B erzielt hat. Diese Information ersetzt du direkt in der Gleichung für alle Punkte.',
 sections:[
 {title:'Die Grundidee',text:'Wenn du bereits weißt, dass y = x + 6 gilt, kannst du in jeder anderen Gleichung statt y einfach (x + 6) schreiben. Genau das heißt einsetzen.',formula:'y = x + 6\nx + y = 34'},
 {title:'Ersetzen mit Klammern',text:'Wir ersetzen y in der zweiten Gleichung vollständig durch x + 6. Achtung: Wenn vor dem Ausdruck eine Zahl oder ein Minus steht, sind Klammern besonders wichtig.',formula:'x + (x + 6) = 34'},
 {title:'Nur noch eine Variable',text:'Jetzt zusammenfassen und nach x auflösen. Anschließend den x-Wert in y = x + 6 einsetzen.',formula:'2x + 6 = 34\n2x = 28 → x = 14\ny = 14 + 6 = 20'},
 {title:'Bei schwierigeren Aufgaben',text:'Auch 2x − y = 5 kannst du nach y umstellen: y = 2x − 5. Beim Einsetzen in 3x + 2y = 21 muss daraus 3x + 2(2x − 5) = 21 werden.'}],
 example:{title:'Eintrittskarten fürs Konzert',steps:['Ein VIP-Ticket kostet 20 € mehr: y = x + 20','Zusammen kosten beide Tickets 100 €: x + y = 100','Einsetzen: x + (x + 20) = 100','2x + 20 = 100 → x = 40','y = 40 + 20 = 60','Normales Ticket 40 €, VIP-Ticket 60 €.']},
 mnemonic:'Unbekannten Ausdruck durch den bekannten Ausdruck ersetzen.',pitfall:'Aus 2·(7 − y) darfst du NICHT 14 − y machen. Richtig ist 14 − 2y.'},
{id:'grafisch',name:'Geraden & Schnittpunkte',subtitle:'Was die Lösung auf einem Koordinatensystem bedeutet',icon:'⌁',minutes:10,
 objectives:['Eine lineare Gleichung als Gerade lesen','Den Schnittpunkt zweier Geraden interpretieren','Parallele und identische Geraden erkennen'],
 analogy:'Zwei Freundinnen gehen auf zwei geraden Wegen durch die Stadt. Wo sich die Wege kreuzen, liegt der gemeinsame Punkt – die Lösung.',
 sections:[
 {title:'Jede Gleichung ist eine Gerade',text:'Eine lineare Gleichung mit zwei Variablen kannst du oft in die Form y = mx + b bringen. Dabei sagt m etwas über die Steigung aus; b ist die Höhe, an der die Gerade die y-Achse schneidet.',formula:'y = 2x − 1'},
 {title:'Der Schnittpunkt',text:'Wenn beide Geraden durch denselben Punkt (x | y) verlaufen, erfüllt dieser Punkt beide Gleichungen gleichzeitig. Genau das ist die Lösung des LGS.',formula:'y = x + 1\ny = −x + 5\nS = (2 | 3)'},
 {title:'Parallele Geraden',text:'Haben zwei unterschiedliche Geraden dieselbe Steigung, sind sie parallel. Sie schneiden sich nie. Dann gibt es keine Lösung.',formula:'y = 2x + 1\ny = 2x − 3'},
 {title:'Deckungsgleiche Geraden',text:'Sind beide Gleichungen nach dem Umformen gleich, liegen die Geraden übereinander. Dann gibt es unendlich viele gemeinsame Punkte.'}],
 example:{title:'Grafisch und rechnerisch',steps:['I:  y = x + 1','II: y = −x + 5','Gleichsetzen: x + 1 = −x + 5','2x = 4 → x = 2','y = 2 + 1 = 3 → S(2 | 3)','Im Geraden-Werkzeug kannst du beide Geraden zeichnen.']},
 mnemonic:'Schnittpunkt = Lösung. Parallel = keine Lösung. Deckungsgleich = unendlich viele.',pitfall:'Beim grafischen Ablesen können Rundungsfehler entstehen. Wenn es genau sein muss, rechne nach.'},
{id:'loesungsarten',name:'Eine, keine oder viele Lösungen?',subtitle:'Was 0 = 0 und 0 = 5 wirklich bedeuten',icon:'∞',minutes:10,
 objectives:['Drei Lösungsarten unterscheiden','Widersprüche erkennen','Identische Gleichungen erkennen'],
 analogy:'Gruppenchat-Drama: Zwei Aussagen können sich genau treffen, sich widersprechen oder genau dieselbe Information wiederholen.',
 sections:[
 {title:'Genau eine Lösung',text:'Wenn die zwei Geraden einen einzigen Schnittpunkt haben, ist nur ein Zahlenpaar richtig. Rechnerisch erhältst du normale Zahlen für x und y.',formula:'x + y = 8\nx − y = 2\n→ x = 5, y = 3'},
 {title:'Keine Lösung',text:'Wenn beim Rechnen eine falsche Aussage entsteht, etwa 0 = 5, kann keine Zahlenkombination beide Gleichungen erfüllen.',formula:'x + y = 5\nx + y = 8\n→ 0 = 3  (falsch)'},
 {title:'Unendlich viele Lösungen',text:'Wenn beim Rechnen eine immer wahre Aussage entsteht, beispielsweise 0 = 0, geben die beiden Gleichungen dieselbe Bedingung an. Dann gibt es bei zwei Variablen unendlich viele Lösungen.',formula:'x + y = 5\n2x + 2y = 10\n→ 0 = 0  (immer wahr)'},
 {title:'Merke: Rechnen statt raten',text:'Dass zwei Gleichungen ähnlich aussehen, ist noch kein Beweis für identische oder parallele Geraden. Forme sie zuerst um und vergleiche dann die Ergebnisse.'}],
 example:{title:'Zwei Geraden im Vergleich',steps:['I:  2x + 2y = 10','II: x + y = 5','I durch 2 teilen: x + y = 5','Nun ist I gleich II. Beide Gleichungen beschreiben dieselbe Gerade.','Unendlich viele Lösungen, z. B. (0 | 5), (1 | 4), (2 | 3).']},
 mnemonic:'0 = Zahl (ungleich 0) → keine. 0 = 0 → unendlich viele.',pitfall:'Ein Ergebnis „0 = 0“ bedeutet NICHT, dass x = 0 und y = 0 gelten.'},
{id:'methoden',name:'Welches Verfahren passt?',subtitle:'Das richtige Werkzeug auswählen',icon:'⚒',minutes:10,
 objectives:['Gleichsetzen, Addieren und Einsetzen unterscheiden','Ein geeignetes Verfahren wählen','Eine Aufgabe mit einem selbst gewählten Verfahren lösen'],
 analogy:'Wie beim Styling: Du hast mehrere Möglichkeiten, aber du wählst das Werkzeug, das für diese Situation am besten passt.',
 sections:[
 {title:'Bereits zweimal „y =“?',text:'Wenn beide Gleichungen schon nach y (oder nach x) aufgelöst sind, ist Gleichsetzen meist am schnellsten.',formula:'y = 2x + 1\ny = 7 − x'},
 {title:'Passende Plus- und Minus-Terme?',text:'Wenn eine Variable schon mit gleichem oder entgegengesetztem Koeffizienten vorkommt, ist Addieren oder Subtrahieren oft ideal.',formula:'x + y = 8\nx − y = 4'},
 {title:'Eine Variable steht allein?',text:'Wenn x = 3y − 2 oder y = 4x + 1 dasteht und die zweite Gleichung noch gemischt ist, hilft direktes Einsetzen.',formula:'x = 3y − 2\n2x + y = 10'},
 {title:'Du darfst wechseln',text:'Es gibt nicht für jedes LGS genau eine „richtige“ Methode. Alle drei Verfahren müssen zur selben Lösung führen. Du kannst auch beim Rechnen eine andere Strategie verwenden.'}],
 example:{title:'Methode selbst auswählen',steps:['I:  2x + 3y = 12','II: 4x − 3y = 6','Die y-Terme sind entgegengesetzt: addieren!','6x = 18 → x = 3','2·3 + 3y = 12 → y = 2','L = {(3 | 2)}']},
 mnemonic:'2× allein: gleichsetzen. Gegensätze: addieren. Einmal allein: einsetzen.',pitfall:'Es geht nicht darum, die Methode auswendig zu erraten – entscheidend ist der richtige Rechenweg.'},
{id:'umformen',name:'Die Rechenwerkstatt',subtitle:'Vorzeichen, Klammern und Brüche sicher beherrschen',icon:'⚗',minutes:12,
 objectives:['Äquivalenzumformungen richtig anwenden','Minus und Klammern sicher behandeln','Brüche durch Multiplizieren beseitigen'],
 analogy:'Beim Kleiderpacken muss alles auf beiden Seiten der Waage im Gleichgewicht bleiben. Was du links änderst, musst du rechts genauso ändern.',
 sections:[
 {title:'Gleichungen im Gleichgewicht',text:'Eine Gleichung ist wie eine Waage. Du darfst auf beiden Seiten die gleiche Zahl addieren, subtrahieren, multiplizieren oder durch dieselbe Zahl ungleich null teilen.',formula:'3x + 5 = 20   | −5\n3x = 15       | :3\nx = 5'},
 {title:'Minuszeichen beachten',text:'Wenn auf einer Seite −4y = 12 steht, teilst du durch −4. Das Ergebnis ist y = −3, nicht +3.',formula:'−4y = 12\ny = −3'},
 {title:'Klammern vollständig auflösen',text:'Eine Zahl vor einer Klammer muss mit jedem Term darin multipliziert werden. Ein Minus dreht alle Vorzeichen in der Klammer um.',formula:'3(x + 2) = 3x + 6\n−2(x − 4) = −2x + 8'},
 {title:'Brüche beseitigen',text:'Du kannst alle Terme einer Gleichung mit dem kleinsten gemeinsamen Nenner multiplizieren. Bei Nennern 2 und 3 ist das beispielsweise 6.',formula:'(x + 2)/3 + 1 = 4\nx + 2 + 3 = 12\nx = 7'}],
 example:{title:'Eine Gleichung Schritt für Schritt',steps:['2(x − 3) = x + 4','Klammer: 2x − 6 = x + 4','Auf beiden Seiten −x: x − 6 = 4','Auf beiden Seiten +6: x = 10','Probe: 2·(10 − 3) = 14 und 10 + 4 = 14. ✓']},
 mnemonic:'Links und rechts immer dasselbe tun. Alle Klammer-Terme mitnehmen.',pitfall:'Man darf nicht durch 0 teilen. Bei Brüchen den gesamten Ausdruck beachten: (x+2)/3 ist etwas anderes als x+2/3.'},
{id:'textaufgaben',name:'Rätsel aus deinem Alltag',subtitle:'Mode, Prellball und Drama in Gleichungen übersetzen',icon:'✧',minutes:12,
 objectives:['Text in zwei Gleichungen übersetzen','Beide Unbekannten berechnen','Antwort mit Einheit formulieren'],
 analogy:'Die Zahlen erzählen nur den halben Plot. Der eigentliche Trick ist, die Hinweise aus der Geschichte in mathematische Gleichungen zu übersetzen.',
 sections:[
 {title:'Das Drehbuch lesen',text:'Lies die Frage sorgfältig. Was ist unbekannt? Wähle dafür zwei passende Variablen. Schreibe bei Preisen unbedingt die Einheit Euro dazu.',formula:'x = Preis eines Tops\ny = Preis einer Jeans'},
 {title:'Hinweise in Gleichungen übersetzen',text:'Wenn zwei Tops und eine Jeans 80 € kosten, wird daraus 2x + y = 80. Wenn ein Top und zwei Jeans 130 € kosten, wird daraus x + 2y = 130.',formula:'2x + y = 80\nx + 2y = 130'},
 {title:'Rechnen und plausibel prüfen',text:'Das Additionsverfahren ergibt x = 10 und y = 60. Prüfe: 2·10 + 60 = 80 und 10 + 2·60 = 130. Beide Rechnungen stimmen.',formula:'Top = 10 €\nJeans = 60 €'},
 {title:'Antwortsatz nicht vergessen',text:'Schreibe am Schluss klar auf, was deine Werte im Alltag bedeuten. Ansonsten weiß niemand, wofür x und y stehen. Auch bei Prellballpunkten oder Gruppenchats gilt das.'}],
 example:{title:'Shopping-Rechnung lösen',steps:['I:  2x + y = 80','II: x + 2y = 130','II · 2: 2x + 4y = 260','Davon I abziehen: 3y = 180 → y = 60','2x + 60 = 80 → x = 10','Ein Top kostet 10 €, eine Jeans 60 €.']},
 mnemonic:'Unbekannte nennen → Hinweise notieren → rechnen → Probe → Antwortsatz.',pitfall:'„Doppelt so teuer“ bedeutet 2x, „20 € teurer“ bedeutet x + 20. Das ist nicht dasselbe.'},
{id:'fehler',name:'Die Fehlerdetektive',subtitle:'Finde typische Denkfehler, bevor sie Punkte kosten',icon:'⚑',minutes:9,
 objectives:['Fehler bei Klammern erkennen','Rechenzeichen kontrollieren','0 = 0 und 0 = Zahl richtig deuten'],
 analogy:'Drama-Detektivin: Manchmal klingt eine Aussage richtig – bis du die Details prüfst. So ist es auch beim LGS.',
 sections:[
 {title:'Klammerfehler',text:'Ein klassischer Fehler: 2(x + 3) = 2x + 3. Hier wurde die 3 vergessen. Du musst beide Summanden mit 2 multiplizieren.',formula:'2(x + 3) = 2x + 6'},
 {title:'Vorzeichenfehler beim Addieren',text:'Beim Addieren gelten die normalen Vorzeichenregeln. Aus (x + y) + (x − y) wird 2x, aber 8 + 2 ist 10 und nicht 6.',formula:'x + y = 8\nx − y = 2\n──────────\n2x = 10'},
 {title:'Ausdrücke brauchen Klammern',text:'Wenn x = 5 − y gilt, muss in 2x + 3y = 11 der Ausdruck vollständig ersetzt werden: 2(5 − y) + 3y = 11.',formula:'2(5 − y) + 3y = 11'},
 {title:'0 = 0 ist nicht „keine Lösung“',text:'Die Aussage 0 = 0 ist immer wahr und zeigt, dass die Gleichungen dieselbe Gerade beschreiben. Ein Widerspruch wie 0 = 3 bedeutet dagegen keine Lösung.'}],
 example:{title:'Fehlerjagd im Beispiel',steps:['Ein falscher Schritt: −3y = −12 → y = −4','Prüfen: (−3)·(−4) = 12, nicht −12.','Richtig: auf beiden Seiten durch −3 teilen.','y = (−12)/(−3) = +4','Probe: −3·4 = −12. ✓']},
 mnemonic:'Nicht raten: Einsetzen, Vorzeichen kontrollieren und Probe machen.',pitfall:'Auch eine richtig angewandte Methode kann durch einen einzigen Vorzeichenfehler ein falsches Ergebnis liefern.'}
];
const tasks=[];
function P(ch,d,title,story,eqs,x,y,hint,solution){tasks.push({id:`${ch}-${d}`,chapter:ch,difficulty:d,title,story,eqs,kind:'pair',answer:[x,y],hint,solution});}
function S(ch,d,title,story,eqs,ans,hint,solution,symbol='x'){tasks.push({id:`${ch}-${d}`,chapter:ch,difficulty:d,title,story,eqs,kind:'single',symbol,answer:ans,hint,solution});}
function C(ch,d,title,story,eqs,options,ans,hint,solution){tasks.push({id:`${ch}-${d}`,chapter:ch,difficulty:d,title,story,eqs,kind:'choice',options,answer:ans,hint,solution});}
// Grundlagen: fünf unterschiedliche Aufgaben.
C('grundlagen',1,'Was ist linear?','Entscheide, welche Gleichung linear ist.',[],['3x + 2y = 12','x² + y = 12','x · y = 12'],0,'Achte auf Hochzahlen und Produkte aus zwei Variablen.',['Linear: Variablen kommen nur in erster Potenz vor.','3x + 2y = 12 ist linear.']);
C('grundlagen',2,'Zwei Hinweise prüfen','Erfüllt x = 2 und y = 3 beide Gleichungen?',['x + y = 5','2x + y = 7'],['Ja, beide stimmen.','Nur die erste stimmt.','Nein, beide sind falsch.'],0,'Setze x = 2 und y = 3 in beide Gleichungen ein.',['2 + 3 = 5.','2·2 + 3 = 7.','Beide Gleichungen stimmen.']);
S('grundlagen',3,'Nach y umstellen','Setze x = 2 ein und berechne den Wert von y.',['4x − 2y = 10'], -1,'Ersetze x durch 2 und stelle nach y um.',['4·2 − 2y = 10','8 − 2y = 10 → −2y = 2','y = −1'],'y');
P('grundlagen',4,'Die geheimen Zahlen','Zusammen ergeben zwei Zahlen 16. Die erste ist um 4 größer.',['x + y = 16','x − y = 4'],10,6,'Addiere beide Gleichungen.',['2x = 20 → x = 10','y = 16 − 10 = 6.']);
C('grundlagen',5,'Warum zwei Hinweise?','Die Gleichung 2x + y = 8 ist gegeben. Warum gibt es noch keine eindeutige Lösung?',[],['Weil es beliebig viele passende Zahlenpaare gibt.','Weil x immer 8 sein muss.','Weil y immer null sein muss.'],0,'Probiere verschiedene Werte für x aus.',['Mit x = 0 folgt y = 8; mit x = 2 folgt y = 4.','Eine einzige Gleichung mit zwei Variablen erlaubt hier unendlich viele Paare.']);
// Gleichsetzungsverfahren
P('gleichsetzen',1,'Zwei Preisformeln','Beide Formeln beschreiben denselben Preis y.',['y = x + 2','y = 2x − 1'],3,5,'Setze x + 2 = 2x − 1.',['x + 2 = 2x − 1 → x = 3','y = 3 + 2 = 5.']);
P('gleichsetzen',2,'Der gleiche Betrag','Setze die beiden y-Ausdrücke gleich.',['y = 3x − 4','y = −x + 8'],3,5,'3x − 4 = −x + 8.',['4x = 12 → x = 3','y = 3·3 − 4 = 5.']);
P('gleichsetzen',3,'Zuerst umstellen','Bringe beide Gleichungen in die Form y = ...',['2x + y = 11','x − y = 1'],4,3,'I: y = 11 − 2x. II: y = x − 1.',['11 − 2x = x − 1','12 = 3x → x = 4','y = 4 − 1 = 3.']);
P('gleichsetzen',4,'Zwei Gleichungen','Löse das LGS mit Gleichsetzen.',['3x − 2y = 8','x + y = 6'],4,2,'I: y = (3x − 8)/2. II: y = 6 − x.',['(3x − 8)/2 = 6 − x','3x − 8 = 12 − 2x → 5x = 20','x = 4; y = 2.']);
P('gleichsetzen',5,'Brüche vergleichen','Stelle die beiden Bruchausdrücke gleich.',['y = (x + 1)/2','y = (3x − 5)/4'],7,4,'Multipliziere die Gleichung mit 4.',['2(x + 1) = 3x − 5','2x + 2 = 3x − 5 → x = 7','y = (7 + 1)/2 = 4.']);
// Additionsverfahren
P('addieren',1,'Plus und Minus','Hier fällt y beim Addieren sofort weg.',['x + y = 9','x − y = 1'],5,4,'Addiere die beiden Gleichungen.',['2x = 10 → x = 5','y = 9 − 5 = 4.']);
P('addieren',2,'Gleiche x-Terme','Subtrahiere eine Gleichung von der anderen.',['2x + 3y = 14','2x − y = 6'],4,2,'I minus II: 4y = 8.',['(2x + 3y) − (2x − y) = 14 − 6','4y = 8 → y = 2','2x − 2 = 6 → x = 4.']);
P('addieren',3,'Entgegengesetzte y-Terme','Hier ist vorher keine Multiplikation nötig.',['3x + 2y = 16','5x − 2y = 16'],4,2,'2y und −2y heben sich beim Addieren auf.',['8x = 32 → x = 4','3·4 + 2y = 16 → y = 2.']);
P('addieren',4,'Koeffizienten anpassen','Multipliziere beide Gleichungen zuerst passend.',['2x + 3y = 13','3x − 2y = 0'],2,3,'Multipliziere I mit 2 und II mit 3.',['4x + 6y = 26','9x − 6y = 0','13x = 26 → x = 2','y = 3.']);
P('addieren',5,'Vorsicht, Minuszeichen!','Passe die Koeffizienten an und prüfe das negative Ergebnis.',['4x − 3y = 17','5x + 2y = 4'],2,-3,'Multipliziere I mit 2 und II mit 3.',['8x − 6y = 34','15x + 6y = 12','23x = 46 → x = 2','4·2 − 3y = 17 → y = −3.']);
// Einsetzungsverfahren
P('einsetzen',1,'Ein Puzzleteil','Ersetze x in der zweiten Gleichung.',['x = y + 2','x + y = 10'],6,4,'Setze (y + 2) + y = 10.',['2y + 2 = 10 → y = 4','x = 4 + 2 = 6.']);
P('einsetzen',2,'Eine Variable ist frei','Setze den ersten y-Ausdruck in die zweite Gleichung ein.',['y = 2x − 3','3x + y = 12'],3,3,'3x + (2x − 3) = 12.',['5x − 3 = 12 → x = 3','y = 2·3 − 3 = 3.']);
P('einsetzen',3,'Die nächste Variable','Setze y = x + 1 ein.',['2x + y = 13','y = x + 1'],4,5,'2x + (x + 1) = 13.',['3x + 1 = 13 → x = 4','y = 4 + 1 = 5.']);
P('einsetzen',4,'Minus vor der Variablen','Mit y = 2 erhältst du hier einen negativen x-Wert.',['x = 3 − 2y','4x − 3y = −10'],-1,2,'Setze x = 3 − 2y in Gleichung II ein.',['4(3 − 2y) − 3y = −10','12 − 11y = −10 → y = 2','x = 3 − 4 = −1.']);
P('einsetzen',5,'Klammern und Brüche','Die Lösung enthält Drittel. Gib Brüche als 11/3 und 1/3 ein.',['3(x − 2y) + 2 = 11','x + y = 4'],11/3,1/3,'Forme I um zu x − 2y = 3; II ergibt x = 4 − y.',['3x − 6y + 2 = 11 → x − 2y = 3','(4 − y) − 2y = 3 → y = 1/3','x = 4 − 1/3 = 11/3.']);
// Grafisches Verfahren
P('grafisch',1,'Erster Schnittpunkt','Zeichne beide Geraden und lies den Schnittpunkt ab.',['y = x + 1','y = −x + 5'],2,3,'Setze die beiden Formeln probeweise gleich.',['x + 1 = −x + 5','2x = 4 → x = 2','y = 2 + 1 = 3.']);
P('grafisch',2,'Steigende Geraden','Wo schneiden sich die beiden Geraden?',['y = 2x − 1','y = x + 2'],3,5,'2x − 1 = x + 2.',['x = 3','y = 3 + 2 = 5.']);
C('grafisch',3,'Zwei parallele Linien','Wie viele Schnittpunkte gibt es?',['y = −x + 4','y = −x − 1'],['Keinen','Genau einen','Unendlich viele'],0,'Beide Geraden haben die Steigung −1, aber verschiedene y-Achsenabschnitte.',['Beide Geraden sind parallel und nicht identisch.','Deshalb besitzen sie keinen Schnittpunkt.']);
P('grafisch',4,'Eine halbe Steigung','Bestimme den Schnittpunkt rechnerisch oder grafisch.',['y = 0,5x + 1','y = −x + 4'],2,2,'0,5x + 1 = −x + 4.',['1,5x = 3 → x = 2','y = −2 + 4 = 2.']);
P('grafisch',5,'Zuerst beide Geraden umstellen','Bringe die Gleichungen vor dem Zeichnen in die Form y = ...',['2x + y = 4','x − y = 5'],3,-2,'y = 4 − 2x und y = x − 5.',['4 − 2x = x − 5','9 = 3x → x = 3','y = 3 − 5 = −2.']);
// Arten der Lösungen
C('loesungsarten',1,'Ein Schnittpunkt','Wie viele Lösungen hat das LGS?',['x + y = 7','x − y = 1'],['Genau eine','Keine','Unendlich viele'],0,'Die Steigungen sind unterschiedlich.',['Addieren: 2x = 8 → x = 4 und y = 3.','Es gibt genau eine Lösung.']);
C('loesungsarten',2,'Doppelte Information','Wie viele Lösungen hat das System?',['2x + 2y = 10','x + y = 5'],['Genau eine','Keine','Unendlich viele'],2,'Teile die erste Gleichung durch 2.',['Beide Gleichungen sind identisch.','Es gibt unendlich viele Lösungen.']);
C('loesungsarten',3,'Ein Widerspruch','Wie viele Lösungen gibt es?',['x − 2y = 3','2x − 4y = 9'],['Genau eine','Keine','Unendlich viele'],1,'Multipliziere die erste Gleichung mit 2 und vergleiche.',['2x − 4y = 6 widerspricht 2x − 4y = 9.','Keine Lösung.']);
C('loesungsarten',4,'Dieselbe Gerade','Wie viele Lösungen besitzt das LGS?',['3x − y = 2','6x − 2y = 4'],['Keine','Unendlich viele','Genau eine'],1,'Die zweite Gleichung ist das Doppelte der ersten.',['Beim Abziehen entsteht 0 = 0.','Unendlich viele Lösungen.']);
C('loesungsarten',5,'Ein schwierigeres System','Wie viele Lösungen hat das System?',['x + 2y = 4','2x − 3y = 1'],['Keine','Unendlich viele','Genau eine'],2,'Die Koeffizienten sind nicht proportional.',['Einsetzen: x = 4 − 2y.','8 − 4y − 3y = 1 → y = 1 und x = 2.','Es gibt genau eine Lösung.']);
// Verfahrenswahl
P('methoden',1,'Beide Seiten bereits isoliert','Wähle das passende Verfahren und rechne.',['y = 2x + 1','y = 7 − x'],2,5,'Hier ist Gleichsetzen besonders kurz.',['2x + 1 = 7 − x → 3x = 6','x = 2, y = 5.']);
P('methoden',2,'Gegensätzliche Terme','Entscheide dich für eine schnelle Methode.',['x + y = 8','x − y = 4'],6,2,'Addition lässt y verschwinden.',['2x = 12 → x = 6','y = 8 − 6 = 2.']);
P('methoden',3,'x steht schon alleine','Welches Verfahren bietet sich an?',['x = 3y − 2','2x + y = 10'],4,2,'Setze (3y − 2) für x ein.',['2(3y − 2) + y = 10','7y = 14 → y = 2','x = 6 − 2 = 4.']);
P('methoden',4,'Gegensätze erkennen','Wähle das schnellste passende Verfahren.',['2x + 3y = 12','4x − 3y = 6'],3,2,'Die y-Terme sind +3y und −3y.',['Addieren: 6x = 18 → x = 3','6 + 3y = 12 → y = 2.']);
P('methoden',5,'Wie würdest du vorgehen?','Die Koeffizienten müssen zunächst angepasst werden.',['2x + 5y = 19','3x − 2y = 0'],2,3,'I · 2 und II · 5 entfernt y; oder setze x = 2y/3 ein.',['I · 2: 4x + 10y = 38','II · 5: 15x − 10y = 0','19x = 38 → x = 2','y = 3.']);
// Umformen
S('umformen',1,'Die Waage ausgleichen','Löse die Gleichung nach x auf.',['3x + 5 = 20'],5,'Ziehe zunächst 5 ab.',['3x = 15','x = 5.']);
S('umformen',2,'Minus vor y','Achte beim Teilen auf das Vorzeichen.',['−4y + 7 = 19'],-3,'Erst −7, dann durch −4 teilen.',['−4y = 12','y = −3.'],'y');
S('umformen',3,'Klammer öffnen','Löse die Klammer vollständig auf.',['2(x − 3) = x + 4'],10,'2x − 6 = x + 4.',['2x − 6 = x + 4','x = 10.']);
S('umformen',4,'Ein Bruch','Multipliziere alle Terme mit 3.',['(x + 2)/3 + 1 = 4'],7,'Zuerst −1: (x + 2)/3 = 3.',['x + 2 = 9','x = 7.']);
S('umformen',5,'Zwei Brüche','Gib eine exakte Zahl ein.',['(2x − 1)/3 − (x + 4)/2 = 1'],20,'Multipliziere die GESAMTE Gleichung mit 6.',['2(2x − 1) − 3(x + 4) = 6','4x − 2 − 3x − 12 = 6','x − 14 = 6 → x = 20.']);
// Alltag
P('textaufgaben',1,'Die zwei geheimen Zahlen','Zwei Zahlen ergeben zusammen 10. Die erste Zahl ist um 2 größer als die zweite.',['x + y = 10','x − y = 2'],6,4,'Addiere die beiden Gleichungen.',['2x = 12 → x = 6','y = 4.']);
P('textaufgaben',2,'Kinobesuch mit Freunden','Zwei Erwachsenenkarten und eine Kinderkarte kosten 23 €. Eine Erwachsenen- und zwei Kinderkarten kosten 19 €. x = Erwachsenenkarte, y = Kinderkarte.',['2x + y = 23','x + 2y = 19'],9,5,'I · 2 und II abziehen, oder I nach y umstellen.',['I · 2: 4x + 2y = 46','Abziehen von II: 3x = 27 → x = 9','y = 23 − 18 = 5.']);
P('textaufgaben',3,'Stifte und Hefte','Drei Stifte und zwei Hefte kosten 11 €. Zwei Stifte und drei Hefte kosten 14 €. x = Stift, y = Heft.',['3x + 2y = 11','2x + 3y = 14'],1,4,'Multipliziere die erste Gleichung mit 3 und die zweite mit 2.',['9x + 6y = 33','4x + 6y = 28','5x = 5 → x = 1','y = 4.']);
P('textaufgaben',4,'Rechteck im Sportfeld','Ein Rechteck hat einen Umfang von 34 cm; seine Länge ist 5 cm größer als seine Breite. x = Länge, y = Breite. Berechne außerdem den Flächeninhalt für dich auf Papier.',['2x + 2y = 34','x − y = 5'],11,6,'Aus dem Umfang folgt x + y = 17.',['x + y = 17 und x − y = 5','2x = 22 → x = 11, y = 6','Fläche: 11·6 = 66 cm².']);
P('textaufgaben',5,'Münzsammlung','In einer Sammlung gibt es 38 Münzen, ausschließlich 1-Euro- und 2-Euro-Münzen. Ihr Gesamtwert ist 61 €. x = Anzahl 1-€-Münzen, y = Anzahl 2-€-Münzen.',['x + y = 38','x + 2y = 61'],15,23,'Subtrahiere die erste von der zweiten Gleichung.',['y = 61 − 38 = 23','x = 38 − 23 = 15','Probe: 15 + 2·23 = 61 €.']);
// Fehlerdetektive
C('fehler',1,'Klammer-Alarm','Ein Schüler behauptet: 2(x + 3) = 2x + 3. Was ist richtig?',['2(x + 3)'],['2x + 6','2x + 3','x + 6'],0,'Die 2 muss jeden Summanden multiplizieren.',['Richtig: 2·x + 2·3 = 2x + 6.']);
C('fehler',2,'Falsch addiert','Bei x + y = 8 und x − y = 2 erhält jemand 2x = 6. Was stimmt?',['x + y = 8','x − y = 2'],['2x = 10','2x = 6','x = 10'],0,'Beim Addieren gilt rechts 8 + 2, nicht 8 − 2.',['(x + y) + (x − y) = 8 + 2','2x = 10 → x = 5, y = 3.']);
C('fehler',3,'Negativ geteilt','Jemand rechnet aus −3y = −12 den Wert y = −4 aus. Welches Ergebnis stimmt?',['−3y = −12'],['y = −4','y = 4','y = 9'],1,'Minus geteilt durch Minus ergibt Plus.',['y = (−12)/(−3) = 4.']);
C('fehler',4,'Klammer beim Einsetzen','Gegeben sind x = 5 − y und 2x + 3y = 11. Welcher Ansatz ist richtig?',['x = 5 − y','2x + 3y = 11'],['2·5 − y + 3y = 11','2(5 − y) + 3y = 11','2(5 + y) + 3y = 11'],1,'Der gesamte Ausdruck (5 − y) ersetzt x.',['2(5 − y) + 3y = 11','10 − 2y + 3y = 11 → y = 1, x = 4.']);
C('fehler',5,'Der große 0 = 0 Irrtum','Bei 2x + 2y = 10 und x + y = 5 entsteht nach Subtraktion 0 = 0. Was bedeutet das?',['2x + 2y = 10','x + y = 5'],['Keine Lösung','Eine Lösung: (0 | 0)','Unendlich viele Lösungen'],2,'Die zweite Gleichung ist genau die Hälfte der ersten.',['Beide Gleichungen beschreiben dieselbe Gerade.','Jedes Paar mit x + y = 5 ist eine Lösung.']);

window.AcademyContent={chapters,tasks,glossary:[
['Lineares Gleichungssystem (LGS)','Mindestens zwei lineare Gleichungen, die gleichzeitig erfüllt werden müssen.'],['Variable','Ein Buchstabe wie x oder y, der für eine unbekannte Zahl steht.'],['Koeffizient','Zahl vor einer Variablen: In 3x ist 3 der Koeffizient.'],['Konstante','Eine feste Zahl ohne Variable.'],['Äquivalenzumformung','Eine Umformung, die die Lösungsmenge einer Gleichung nicht verändert.'],['Gleichsetzungsverfahren','Beide Gleichungen nach derselben Variablen auflösen und die anderen Seiten gleichsetzen.'],['Additionsverfahren','Gleichungen so addieren oder subtrahieren, dass eine Unbekannte wegfällt.'],['Einsetzungsverfahren','Eine Variable isolieren und ihren Ausdruck in die andere Gleichung einsetzen.'],['Schnittpunkt','Punkt, an dem sich zwei Geraden kreuzen; er ist die Lösung eines grafischen LGS.'],['Lösungsmenge','Menge aller Zahlenpaare, die ein Gleichungssystem erfüllen.'],['Probe','Einsetzen der gefundenen Werte in beide ursprünglichen Gleichungen.'],['Steigung','Beschreibt, wie stark eine Gerade steigt oder fällt.'],['y-Achsenabschnitt','Höhe, an der eine Gerade die senkrechte Achse schneidet.'],['Parallele Geraden','Geraden mit gleicher Steigung, die nicht aufeinanderliegen und sich nicht schneiden.'],['Identische Geraden','Zwei Gleichungen beschreiben dieselbe Gerade.'],['Widerspruch','Beim Umformen entsteht eine falsche Aussage wie 0 = 3.'],['Unendlich viele Lösungen','Die beiden Gleichungen beschreiben dieselbe Gerade.'],['Distributivgesetz','Die Regel zum Klammerauflösen: a(b+c) = ab+ac.'],['Bruchgleichung','Eine Gleichung, in der Brüche vorkommen.'],['Nenner','Zahl unter dem Bruchstrich; bei Brüchen nie null.'],['Gleichgewicht','Vergleich für eine Gleichung: Links und rechts muss dasselbe gelten.'],['Rückeinsetzen','Eine bekannte Variable einsetzen, um die zweite zu berechnen.'],['Koordinatensystem','Ein System mit x- und y-Achse zum Darstellen von Punkten und Geraden.'],['Schwierigkeitsgrad','Die Aufgaben sind von 1 (sehr leicht) bis 5 (sehr schwierig) geordnet.'],['Prozentwert','Anteil von hundert; in der Abschlussprüfung bedeuten 80 % mindestens 8 von 10 richtigen Antworten.']
]};
})();

