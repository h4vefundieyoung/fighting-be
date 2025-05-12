export const validateEntityKeys = (requestBody, entity) => {
  const keys = Object.keys(requestBody);
  return keys.length && keys.every((key) => key in entity);
};
