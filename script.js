function laskeIka(syntymaPaiva) {
    const nyt = new Date();
    const syntyma = new Date(syntymaPaiva);

    let ika = nyt.getFullYear() - syntyma.getFullYear();
    const kuukausiEro = nyt.getMonth() - syntyma.getMonth();
    const paivaEro = nyt.getDate() - syntyma.getDate();

    // Jos syntymäpäivä ei ole vielä ollut tänä vuonna, vähennetään yksi vuosi
    if (kuukausiEro < 0 || (kuukausiEro === 0 && paivaEro < 0)) {
        ika--;
    }

    return ika;
}
const syntymaPaiva = "2000-06-15"; 
const ika = laskeIka(syntymaPaiva);

const ageTextElement = document.getElementById("age-text");
if (ageTextElement) {
    ageTextElement.textContent = `Olen ${ika}-vuotias opiskelija.`;
}
