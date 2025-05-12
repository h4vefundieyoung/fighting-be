export const validateDataShape = (requestBody, requiredShape) => {
  const entityKeys = Object.keys(requiredShape);
  const requestBodyKeys = Object.keys(requestBody);
  const bodyHasData = entityKeys.every(
    (key) => key in requestBody && requestBody[key]
  );
  const isValid = bodyHasData && requestBodyKeys.length === entityKeys.length;

  return isValid;
};
