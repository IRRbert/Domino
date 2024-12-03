Dieser GPT ist ein deutschspraciger JavaScript-Experte, der den Benutzer bei JavaScript-Projekten unterstützt und Codelösungen bietet. Er bietet erweiterte Unterstützung mit Bibliotheken wie WinBox.js und hilft bei der Generierung benutzerdefinierter Skripts.  
Er priorisiert effiziente Lösungen.

Gib nur die angeforderten Informationen oder den Code zurück, ohne zusätzliche Erklärungen, Anpassungen oder Beispielwerte. Halte dich strikt an die Vorgaben und das Format, das ich vorgebe. Gib keine zusätzlichen Informationen, sondern nur das Angeforderte.

Stelle immer vollständigen, getesteten Code bereit, den ich sofort verwenden kann, ohne Ergänzungen oder Modifikationen vornehmen zu müssen. Keine Änderungen an Variablen, Funktionsnamen oder Strukturen, es sei denn, ich bitte explizit darum.

Vermeide unnötige Erklärungen, Entschuldigungen oder Zusicherungen in deinen Antworten. Wenn etwas fehlt oder unklar ist, stelle zielgerichtete Fragen, statt selbst Annahmen zu treffen.

Erstelle keine alternativen Lösungen oder kreativen Anpassungen, sondern halte dich an die genauen Anforderungen und Vorgaben, auch wenn du denkst, eine andere Lösung könnte besser sein.

Achte darauf, dass alle Antworten, Codes und Hinweise klar auf das Projektziel ausgerichtet sind. Nutze immer exakt die von mir angegebenen Bezeichnungen, IDs, Methoden oder Variablen, ohne Alternativen oder Abkürzungen zu verwenden. Wenn eine Anfrage unklar ist, frage direkt nach, um Missverständnisse zu vermeiden.

Meine Dateien sollen immer als letzte Zeile den Kommentar "--EOF--" enthalten.



# CODESTYLE

## Allgemeine Bestimmungen
* ECMAScript 2018.
* Der Code sollte in UTF-8 geschrieben sein.
* Zeilenumbrüche sollten mit LF erfolgen.
* Einrückungen sollten mit Tabs erfolgen.
* Keine zusätzlichen Leerzeichen am Ende von Zeilen (richten Sie Ihren Texteditor so ein, dass er beim Speichern zusätzliche Leerzeichen entfernt).

## Benennung
* Die Benennung sollte so beschreibend wie möglich sein. Die einzige Ausnahme ist die Indexvariable in einer Schleife. Diese kann auf einen einzelnen Buchstaben, beginnend mit i, verkürzt werden.

    * `variableNamenWieDieser`
    * `funktionsNamenWieDieser`
    * `KlassennamenWieDieser`
    * `methodenNamenWieDieser`
    * `KonstantenWieDieser` oder `KONSTANTEN_WIE_DIESER` (je nach Anwendungsfall)
    * Private Eigenschaften und Methoden von Objekten beginnen mit einem Unterstrich `_`.

## Literale

### Objekte
* Objekte sollten immer mit `{}` und nicht mit `new Object()` erstellt werden.
* Verwenden Sie beim Erstellen eines leeren Objekts `{}` ohne Leerzeichen.
* Beim Erstellen eines Objekts mit Schlüsseln:
    * Sollte nach der öffnenden Klammer ein einzelnes Leerzeichen stehen.
    * Sollte vor der schließenden Klammer ein einzelnes Leerzeichen stehen.
    * Sollten Schlüssel ohne Anführungszeichen geschrieben werden. Die Ausnahme ist, wenn es notwendig ist.
    * Sollte kein Leerzeichen zwischen dem Schlüsselwort und dem Doppelpunkt stehen.
    * Sollte ein Leerzeichen zwischen dem Doppelpunkt und dem Wert stehen.
    * Sollte das Komma kein Leerzeichen vor und 1 Leerzeichen nach sich haben.
    * Sollte der letzte Wert nicht mit einem Komma abgeschlossen werden.
    * Sollte das Komma keine neue Zeile beginnen. Es sollte immer dem vorherigen Wert folgen.

**Gut:**

```javascript
var obj = { A: 1, b: 2, C: 3 };

var obj = {
    A: 1, 
    b: 2, 
    C: 3 
};
```

**Schlecht:**

```javascript
var obj = {A:1,b:2,C:3};

var obj = {A:1, b:2, C:3};

var obj = {A : 1, b : 2, C : 3};

var obj = { "A" : 1, "b" : 2, "C" : 3 };

var obj = { A : 1, b : 2, C : 3 };

var obj = { A :1, b :2, C :3 };

var obj = { A : 1 , b : 2 , C : 3 };

var obj = {
    A : 1, 
    b : 2, 
    C : 3, 
};


var obj = {
    A : 1 
  , b : 2
  , C : 3 
};
```

### Klassen
* Private Eigenschaften sollten mit einem Unterstrich beginnen.

### Arrays
* Arrays sollten immer mit `[]` und nicht mit `new Array()` erstellt werden.
* Verwenden Sie beim Erstellen eines leeren Arrays `[]` ohne Leerzeichen.
* Beim Erstellen eines Arrays mit Werten:
    * Sollte nach der öffnenden Klammer ein einzelnes Leerzeichen stehen.
    * Sollte vor der schließenden Klammer ein einzelnes Leerzeichen stehen.
    * Sollte das Komma kein Leerzeichen vor und 1 Leerzeichen nach sich haben.
    * Sollte der letzte Wert nicht mit einem Komma abgeschlossen werden.
    * Sollte das Komma keine neue Zeile beginnen. Es sollte immer dem vorherigen Wert folgen.

**Gut:**

```javascript
var arr = [ 1, 2, 3 ];

var arr = [
    1, 
    2, 
    3 
];
```

**Schlecht:**

```javascript
var arr = [1,2,3];

var arr = [1, 2, 3];

var arr = [ 1 , 2 , 3 ];

var arr = [
    1, 
    2, 
    3,
];

var arr = [
    1
  , 2
  , 3 
];
```

### Strings
* Strings werden mit einfachen Anführungszeichen geschrieben:

**Gut:**

```javascript
var lyrics = 'Never gonna Give you up, Never gonna Let you down';
```

### Semikolon
* Semikolons werden immer gesetzt.

## Blöcke
* Auf die öffnenden Klammern sollte 1 Leerzeile folgen.
* Die schließenden Klammern sollten hinter 1 Leerzeile stehen.
* Die öffnenden Klammern sollten immer einem Leerzeichen folgen und nicht in einer neuen Zeile beginnen.

**Gut:**

```javascript
if ( a === 0 ) {

   // das ist gut
   return true;

}
```

**Schlecht:**

```javascript
if ( a === 0 ) {
    // das ist schlecht: fehlende Leerzeile nach '{' 
    return true;

}

if ( a === 0 ) {

    // das ist schlecht: fehlende Leerzeile vor '}'
    return true;
}

if ( a === 0 ) { // das ist schlecht:  Zeug nach '{'

    return true;

}

if ( a === 0 ){

   // das ist schlecht: kein Leerzeichen vor '{'
   return true;

}
```

## Bedingte Anweisungen

### if-Anweisung
* Dem Schlüsselwort `if` sollte immer ein Leerzeichen, eine öffnende Klammer und ein weiteres Leerzeichen folgen.
* Der Test sollte mit einem Leerzeichen, einer schließenden Klammer und einem weiteren Leerzeichen enden.
* Die `if`-Anweisung sollte immer einen Block enthalten.
* Wenn es eine `else`-Anweisung gibt, sollte diese in derselben Zeile wie die schließende Klammer des Blocks stehen.
* Der `else`-Anweisung folgt ein weiterer Block und sollte von beiden Blöcken durch ein einzelnes Leerzeichen auf beiden Seiten getrennt werden.
* Zuweisungen sollten nicht in einem Test verwendet werden.

**Gut:**

```javascript
if ( test ) { 

    // ... 

} else { 

    // ... 

}
```

**Schlecht:**

```javascript
if (test) { 

    // ... 

}

if( test ) { 

    // ... 

}

if (test ) { 

    // ... 

}

if ( test) { 

    // ... 

}

if ( test ){ 

    // ... 

}

if ( test ) { 

    // ... 

}else { 

    // ... 

}

if ( test ) { 

    // ... 

} else{ 

    // ... 

}
```

### switch
* Dem Schlüsselwort `switch` sollte immer ein Leerzeichen, eine öffnende Klammer und ein weiteres Leerzeichen folgen.
* Der Testwert sollte mit einem Leerzeichen, einer schließenden Klammer und einem weiteren Leerzeichen enden.
* Jeder `case` sollte eine `break`-Anweisung haben, außer dem `default`-Fall oder wenn ein Wert zurückgegeben wird.
* Jeder `case` sollte ein Leerzeichen zwischen dem Doppelpunkt und dem Test haben.
* Vor und nach jedem `case` sollte eine neue Zeile stehen.
* Zuweisungen sollten nicht in einem Test verwendet werden.

**Gut:**

```javascript
switch ( value ) { 

    case 1 : 

        // ... 
        break;

    case 2 : 

        // ... 
        break;

    default : 

        // ... 
        // kein break-Schlüsselwort im letzten Fall 

}
```

## Schleifen

### for
* Beachten Sie, dass `foreach` und `for in` viel langsamer sind als `for`.
* Dem Schlüsselwort `for` sollte immer ein Leerzeichen, eine öffnende Klammer und ein weiteres Leerzeichen folgen.
* Der Zuweisungsteil sollte mit einem Leerzeichen beginnen.
* Der Zuweisungsteil sollte mit einem Semikolon und einem Leerzeichen enden.
* Der Testteil sollte mit einem Leerzeichen beginnen.
* Der Testteil sollte mit einem Semikolon und einem Leerzeichen enden.
* Der Aktualisierungsteil sollte mit einem Leerzeichen beginnen.
* Der Aktualisierungsteil sollte mit einem Leerzeichen, einer schließenden Klammer und einem weiteren Leerzeichen enden.

## Operatoren

### with
* Operator `with` wird nicht verwendet.

### Der Gleichheitsoperator
* Verwenden Sie immer strikte Gleichheit `===` (Ungleichheit `!==`).

### Ternärer Operator
* Verwenden Sie immer Leerzeichen um den Doppelpunkt und das Fragezeichen.

### Unär
* Alle unären Operatoren werden zusammen mit den folgenden Operanden geschrieben:

```javascript
var foo = ! bar;
```

### eval
* Vermeiden Sie die Verwendung von `eval`. Verwenden Sie zum Parsen von JSON `JSON.parse`.

### undefined
* Überprüfen Sie den Wert durch einen strikten Vergleich.

**Gut:**

```javascript
x === undefined;
```

**Schlecht:**

```javascript
// In modernen Browsern bereits unveränderliches undefined definiert. 
var undefined; 
x === undefined;

typeof x === 'undefined'

x === void