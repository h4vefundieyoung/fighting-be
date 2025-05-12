export const errorMessages = {
  dataShapeError: "Wrong data shape",
  emailError: "Gmail required",
  passError: "Min pass length is 4",
  phoneError: "Wrong phone format",
  healthError: "Health value should be a number between 80 and 120",
  defenseError: "Defense value should be a number between 1 and 10",
  powerError: "Power value should be a number between 1 and 100",
  fightLogError: "Fight log should be an array containing logs",
  invalidUuid: "Invalid fighter uuid",
  entityExists: (field) => `Entity with this ${field} is already exists`,
};
