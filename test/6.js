const jsonAngka = {
  1: "Satu",
  2: "Dua",
  3: "Tiga",
  4: "Empat",
  5: "Lima",
  6: "Enam",
  7: "Tujuh",
  8: "Delapan",
  9: "Sembilan",
  10: "Sepuluh",
  100: "Seratus",
  juta: "Juta",
  puluh: "Puluh",
  belas: "Belas",
  ribu: "Ribu",
  ",": "koma",
};
const nominal = "Rp.10.113.199,50";
const splitByDots = nominal.split(".");
const resultArr = [];
const getExtraNominal = (str, i) => {
  const lengthStr = str.length - 1;
  const perbandingan = lengthStr - i;
  if (perbandingan == 2) {
    return jsonAngka.juta;
  }
  if (perbandingan == 1) {
    return jsonAngka.ribu;
  }
};
for (let index = 0; index < splitByDots.length; index++) {
  const element = splitByDots[index];

  const numberElement = Number(element);
  if (numberElement > 0) {
    if (element.length === 3) {
      for (let index2 = 0; index2 < element.length; index2++) {
        const element2 = element[index2];
        const numberElement2 = Number(element2);
        if (index2 == 0 && numberElement2 == 1) {
          resultArr.push(jsonAngka[100]);
        } else {
          if (index2 === element.length - 1) {
            resultArr.push(jsonAngka[numberElement2]);
            resultArr.push("Belas");
          }
        }
      }
    } else {
      resultArr.push(jsonAngka[numberElement]);
    }
    resultArr.push(getExtraNominal(splitByDots, index))
  }
}
for (let index3 = 0; index3 < splitByDots[splitByDots.length - 1].length; index3++) {
  const element3 = splitByDots[splitByDots.length - 1][index3];
  const numberElement3 = Number(element3);

  if (index3 == 0 && numberElement3 == 1) {
    resultArr.push(jsonAngka[100]);
  } else {
    if (index3 == 1) {
      resultArr.push(jsonAngka[numberElement3]);
      resultArr.push(jsonAngka.puluh);
    } else if (index3 == 2) {
      resultArr.push(jsonAngka[numberElement3]);
      resultArr.push("Koma");
    }
  }
}

const splitByComa = splitByDots[splitByDots.length - 1].split(",")[1]
for (let index = 0; index < splitByComa.length; index++) {
  const element = splitByComa[index];
  const numberElement = Number(element);
  if (index == 0) {
    resultArr.push(jsonAngka[element]);
    resultArr.push(jsonAngka.puluh);
  }
}

console.log(`${resultArr.join(" ")} Rupiah`);
