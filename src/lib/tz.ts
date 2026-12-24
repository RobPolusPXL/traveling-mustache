// Uurverschil met België; zomer- of wintertijd volgt automatisch de datum.
// Wordt bij het bouwen gebruikt én in de browser (zodat de tekst klopt na een klokwissel).
function uurVanGmt(tz: string, datum: Date) {
  const deel = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" })
    .formatToParts(datum).find((x) => x.type === "timeZoneName")!.value; // "GMT", "GMT-5" of "GMT+5:30"
  const [, teken, uur = "0", minuten = "0"] = deel.match(/GMT([+-])?(\d+)?(?::(\d+))?/)!;
  return (teken === "-" ? -1 : 1) * (+uur + +minuten / 60);
}

export function tijdzone(tz: string, nu = new Date()) {
  const gmt = uurVanGmt(tz, nu);
  const verschil = gmt - uurVanGmt("Europe/Brussels", nu);
  return {
    gmt: `GMT${gmt < 0 ? "−" : "+"}${Math.abs(gmt)}`,
    verschil: verschil ? `${Math.abs(verschil)} u ${verschil < 0 ? "vroeger" : "later"} dan in België` : "Zelfde tijd als in België",
  };
}
