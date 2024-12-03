
class DominoStone {
    constructor(left, right) {
        this.left = left;
        this.right = right;
        this.playerId = null; // Spielerzuordnung
        this.onTable = false; // Liegt der Stein auf dem Tisch?
        this.turnPlaced = null; // Zugnummer, in dem der Stein gelegt wurde
    }

    isDouble() {
        return this.left === this.right;
    }

    value() {
        return this.left + this.right;
    }

    toString() {
        return `[${this.left}|${this.right}]`;
    }
}

export default DominoStone;
