const sampleArray2 = [2, 5, 8, 9];
const sampleArray = [1, 2, 3, 4, 5, 6, 7];
const resultArray = [];

for (
  let index = 0;
  index < (sampleArray.length > sampleArray2.length
    ? sampleArray.length
    : sampleArray2.length);
  index++
) {
  const element = sampleArray.length > sampleArray2.length
    ? sampleArray[index]
    : sampleArray2[index];

  if (sampleArray.length > sampleArray2.length) {
    if (!sampleArray2.includes(element)) {
      resultArray.push(element)
    }
  } else {
    if (!sampleArray.includes(element)) {
      resultArray.push(element)
    }
  }
}
console.log(resultArray);

