import { fightRepository } from "../repositories/fightRepository.js";
import { NotFoundError } from "../errors/NotFound.js";

class FightService {
  getAllFights() {
    const fights = fightRepository.getAll();
    return fights;
  }

  searchFight(params) {
    const fight = fightRepository.getOne(params);

    if (!fight) {
      throw new NotFoundError();
    }

    return fight;
  }

  addFight(fightData) {
    return fightRepository.create(fightData);
  }
  
  deleteFight(id) {
    this.searchFight({ id });
    fightRepository.delete(id);
  }
}

const fightService = new FightService();

export { fightService };
