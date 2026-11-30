abstract class Game {
  abstract start(): void;
}

class FootballGame extends Game {
  start(): void {
    console.log("The football match has kicked off.");
  }
}

class CricketGame extends Game {
  start(): void {
    console.log("The cricket match has started with the toss.");
  }
}

new FootballGame().start();
new CricketGame().start();