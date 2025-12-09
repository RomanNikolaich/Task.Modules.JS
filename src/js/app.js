import Game, {  GameSavingData, readGameSaving as loadGame, writeGameSaving as saveGame} from "./game.js";
import Character from "./domain.js";

const game = new Game();
game.start();
console.log('app worked');
console.log(GameSavingData, loadGame, saveGame, Character);

