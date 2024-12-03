
import DominoStone from './DominoStone.js';
import Player from './Player.js';

class Game {
    constructor() {
        this.allDominoes = [];
        this.players = [
            new Player(1, "Spieler 1", "#FF5733"), // Spieler mit ID, Name und Farbe
            new Player(2, "Spieler 2", "#33A8FF")
        ];
        this.table = [];
        this.currentPlayerIndex = 0;
        this.turnNumber = 1;
        this.initGame();
    }

    generateDominoes() {
        this.allDominoes = [];
        for (let i = 0; i <= 6; i++) {
            for (let j = i; j <= 6; j++) {
                const stone = new DominoStone(i, j);
                stone.onTable = false; // Stein liegt anfangs nicht auf dem Tisch
                this.allDominoes.push(stone);
            }
        }
        this.allDominoes.sort(() => Math.random() - 0.5); // Shuffle

        // Spielersteine zuweisen
        const spieler1Steine = this.allDominoes.splice(0, 7);
        const spieler2Steine = this.allDominoes.splice(0, 7);

        spieler1Steine.forEach(stone => (stone.playerId = 1));
        spieler2Steine.forEach(stone => (stone.playerId = 2));
    }

    initGame() {
        this.generateDominoes();
        this.updateDisplay();
    }

    displayPlayerStones(spielerId) {
        const spielerSteine = this.allDominoes
            .filter(stone => stone.playerId === spielerId && !stone.onTable)
            .sort((a, b) => a.value() - b.value());

        const spielerDiv = document.getElementById(`player${spielerId}`);
        spielerDiv.innerHTML = `<h2>${this.players[spielerId - 1].name}</h2>`;
        spielerSteine.forEach(stone => {
            const stoneDiv = document.createElement("span");
            stoneDiv.className = "domino";
            stoneDiv.textContent = stone.toString();
            stoneDiv.style.backgroundColor = this.players[spielerId - 1].color;
            spielerDiv.appendChild(stoneDiv);
        });
    }

    placeStoneOnTable(stone, turn) {
        stone.onTable = true;
        stone.turnPlaced = turn;
        this.table.push(stone);
    }

    nextMove() {
        const currentPlayer = this.players[this.currentPlayerIndex];
        const playerStones = this.allDominoes.filter(
            stone => stone.playerId === currentPlayer.id && !stone.onTable
        );

        const validMoves = playerStones.filter(
            stone =>
                this.table.length === 0 ||
                stone.left === this.table[0]?.left ||
                stone.right === this.table[0]?.left ||
                stone.left === this.table[this.table.length - 1]?.right ||
                stone.right === this.table[this.table.length - 1]?.right
        );

        if (validMoves.length === 0) {
            alert(`${currentPlayer.name} kann nicht setzen.`);
            this.currentPlayerIndex =
                (this.currentPlayerIndex + 1) % this.players.length;
            this.updateDisplay();
            return;
        }

        const stoneToPlay = validMoves[0];
        this.placeStoneOnTable(stoneToPlay, this.turnNumber++);

        this.currentPlayerIndex =
            (this.currentPlayerIndex + 1) % this.players.length;
        this.updateDisplay();
    }

    updateDisplay() {
        this.displayPlayerStones(1);
        this.displayPlayerStones(2);

        const tischDiv = document.getElementById("table");
        tischDiv.innerHTML = "<h2>Steine auf dem Tisch</h2>";
        this.table.forEach(stone => {
            const stoneDiv = document.createElement("span");
            stoneDiv.className = "domino";
            stoneDiv.textContent = stone.toString();
            tischDiv.appendChild(stoneDiv);
        });

        this.players.forEach((player, index) => {
            const playerDiv = document.getElementById(`player${player.id}`);
            playerDiv.style.color =
                index === this.currentPlayerIndex ? "red" : "black";
        });
    }
}

// Create and expose the Game instance globally
const game = new Game();
window.game = game;

export default Game;
