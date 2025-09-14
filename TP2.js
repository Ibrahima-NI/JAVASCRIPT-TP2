let age = 26;
let niveau = "bac";
let emploi = true;

if (age > 60) {
  console.log("Formation non adaptée.");
} else if (
  age >= 18 &&
  (niveau === "bac" || niveau === "licence" || niveau === "master")
) {
  if (age < 25) {
    console.log("Inscription acceptée. Vous bénéficiez de la gratuité.");
  } else {
    let prix = 200;

    if (emploi === true) {
      prix *= 0.5;
    }

    console.log("Inscription acceptée. Vous devez payer " + prix + "€.");
  }
} else {
  console.log("Inscription refusée. Conditions non remplies.");
}
