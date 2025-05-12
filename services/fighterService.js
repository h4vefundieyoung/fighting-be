import { fighterRepository } from "../repositories/fighterRepository.js";
import { errorMessages, RequestError, NotFoundError } from "../errors/index.js";

class FighterService {
  getAllFighters() {
    const fighters = fighterRepository.getAll();
    return fighters;
  }

  searchFighter(params) {
    const item = fighterRepository.getOne(params);
    if (!item) {
      throw new NotFoundError();
    }
    return item;
  }

  addFighter(fighterData) {
    const defaultHealth = 85;
    if (!fighterData?.health) fighterData.health = defaultHealth;
    this.normalizeData(fighterData);

    this.checkDuplicates(fighterData);

    return fighterRepository.create(fighterData);
  }

  updateFighter(id, fighterData) {
    this.normalizeData(fighterData);
    this.searchFighter({ id });
    this.checkDuplicates(fighterData);
    return fighterRepository.update(id, fighterData);
  }

  deleteFighter(id) {
    this.searchFighter({ id });
    return fighterRepository.delete(id);
  }

  checkDuplicates({ name }) {
    let errMessage = "";

    if (name) {
      try {
        this.searchFighter({ name });
        errMessage = errorMessages.entityExists("name");
      } catch (e) {}
    }

    if (errMessage) throw new RequestError(errMessage);
  }

  normalizeData(fighterData) {
    if (fighterData?.name) fighterData.name = fighterData.name.toLowerCase();
  }
}

const fighterService = new FighterService();

export { fighterService };
