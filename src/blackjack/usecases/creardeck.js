import _ from "underscore";

// Esta función crea un nuevo deck
/**
 * 
 * @param {Array<string>} tiposDeCarta Ejemplo : ["C", "D", "H",]
 * @param {Array<string>} tiposEspeciales Ejemplo : ["A", "J", "K",]
 * @returns {array}
 */
export function crearDeck(tiposDeCarta, tiposEspeciales) {

    if (!tiposDeCarta || tiposDeCarta.length === 0)
        throw new Error("Tipos de cartas es obligatorio");


    let deck = [];

    for (let i = 2; i <= 10; i++) {
        for (let tipo of tiposDeCarta) {
            deck.push(i + tipo);
        }
    }

    for (let tipo of tiposDeCarta) {
        for (let esp of tiposEspeciales) {
            deck.push(esp + tipo);
        }
    }
    // console.log( deck );
    deck = _.shuffle(deck);
    console.log(deck);
    return deck;
}