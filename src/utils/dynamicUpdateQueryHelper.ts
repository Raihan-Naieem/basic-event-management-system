// dynamically creates set clause
export const dynamicUpdateQueryHelper = (updatedTable: Object) => {
  const attributes = Object.keys(updatedTable);
  const values: string[] = Object.values(updatedTable);
  const dynamicSetList = [];
  for (let i = 1; i <= attributes.length; i++) {
    dynamicSetList.push(`${attributes[i - 1]} = $${i}`);
  }
  const updateHelper = dynamicSetList.join(" ,");

  return { updateHelper, values };
};
