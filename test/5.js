let nama = "PT.AbadI*perKASa@BeRsAmA-DIGItAL#SolUTiONs";

const splitbintang = nama.split("*");
const splitA = splitbintang[1].split("@");
const splitStrip = splitA[1].split("-");
const splitHashtag = splitStrip[1].split("#");

const firstLetterUpperCase = (str) => {
  if (typeof str === "string") {
    const lowCase = str.toLowerCase();
    const first = lowCase.charAt(0).toUpperCase();
    return `${first}${lowCase.slice(1)}`;
  }
};

console.log(
  `${splitbintang[0].slice(0, splitbintang[0].length - 1)}${splitbintang[0].slice(splitbintang[0].length - 1).toLowerCase()} ${firstLetterUpperCase(
    splitA[0]
  )} ${firstLetterUpperCase(splitStrip[0])} ${firstLetterUpperCase(splitHashtag[0])} ${firstLetterUpperCase(splitHashtag[1])}`
);
