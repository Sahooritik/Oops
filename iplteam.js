class Iplteam {
  static #teamCount = 0;
  #win = 0;
  #loss = 0;
  static #champion;
  constructor(Tn, ci, c) {
    this.teamName = Tn;
    this.city = ci;
    this.captain = c;
    Iplteam.#teamCount++;
    this.#win = 0;
    this.#loss = 0;
    Iplteam.#champion = null;
  }

  getInfo() {
    console.log("Team", this.teamName);
    console.log("City", this.city);
    console.log("Captain", this.captain);
    return this;
  }

  static getTotalTeams() {
    console.log(Iplteam.#teamCount);
    return this;
  }

  recordResult(res) {
    if (res == "win") {
      this.#win += 1;
    } else {
      this.#loss += 1;
    }
  }

  getStats() {
    console.log("win", this.#win);
    console.log("loss", this.#loss);
  }

  static setChampion(name) {
    Iplteam.#champion = name;
  }

  static getChampion() {
    console.log(Iplteam.#champion);
  }

  static compare(obj1,obj2){
    if(obj1.#win > obj2.#win){
      console.log(obj1.teamName + " has more wins than " + obj2.teamName);
    } else if(obj1.#win < obj2.#win){
      console.log(obj2.teamName + " has more wins than " + obj1.teamName);
    } else {
      console.log("Both teams have equal wins.");
    }
  }
}

const csk = new Iplteam("Chennai Super Kings", "Chennai", "Dhoni");
const mi = new Iplteam("Mumbai Indians", "Mumbai", "Rohit");
const rcb = new Iplteam("Royal Challengers", "Bengaluru", "Kohli");

csk.recordResult("win");
csk.recordResult("win");
csk.recordResult("loss");

mi.recordResult("win");
mi.recordResult("win");
mi.recordResult("win");

csk.getInfo();
csk.getStats();

Iplteam.getTotalTeams();
Iplteam.setChampion("Mumbai Indians");
Iplteam.getChampion();
