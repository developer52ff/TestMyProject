export type Language = 'EN' | 'FR' | 'ES' | 'IT' | 'DE' | 'NL';

export interface LocalizationStrings {
    goButtonText: string;
    cashoutButtonText: string;
    cashoutButtonCurrency: string;
    superJackpot: string;
    instructionLandscape1: string;
    instructionPortrait1: string;
    instructionLandscape2: string;
    instructionPortrait2: string;
    instructionLandscape3: string;
    instructionPortrait3: string;
    instructionLandscape4: string;
    instructionPortrait4: string;
    bonusLandscape: string;
    bonusPortrait: string;
    downloadButton: string;
}

export const localizations: Record<Language, LocalizationStrings> = {
    EN: {
        goButtonText: 'GO',
        cashoutButtonText: 'CASH OUT',
        cashoutButtonCurrency: 'EUR',
        superJackpot: 'SUPER\nJACKPOT!',
        instructionLandscape1: '1. DOWNLOAD THE APP',
        instructionPortrait1: '1. DOWNLOAD THE APP',
        instructionLandscape2: '2. REGISTER',
        instructionPortrait2: '2. REGISTER',
        instructionLandscape3: '3. MAKE A DEPOSIT AND RECEIVE A BONUS OF\nUP TO 1500 €',
        instructionPortrait3: '3. MAKE A DEPOSIT AND\nRECEIVE A BONUS OF UP TO\n1500 €',
        instructionLandscape4: '4. SEARCH FOR CHICKEN ROAD 2',
        instructionPortrait4: '4. SEARCH FOR CHICKEN\nROAD 2',
        bonusLandscape: 'BONUS UP TO 1500€\n+ 250 FREE SPINS',
        bonusPortrait: 'BONUS\nUP TO 1500€\n+ 250 FREE SPINS',
        downloadButton: 'DOWNLOAD'
    },
    FR: {
        goButtonText: 'ALLEZ !',
        cashoutButtonText: 'RETIRER',
        cashoutButtonCurrency: 'EUR',
        superJackpot: 'SUPER\nJACKPOT!',
        instructionLandscape1: '1. Télécharge l’application'.toUpperCase(),
        instructionPortrait1: '1. Télécharge l’application'.toUpperCase(),
        instructionLandscape2: '2. Inscris-toi'.toUpperCase(),
        instructionPortrait2: '2. Inscris-toi'.toUpperCase(),
        instructionLandscape3: '3. Effectue un dépôt et reçois un bonus\njusqu’à 1500 €'.toUpperCase(), 
        instructionPortrait3: '3. Effectue un dépôt et\nreçois un bonus\njusqu’à 1500 €'.toUpperCase(),
        instructionLandscape4: '4. Recherche Chicken Road 2'.toUpperCase(),
        instructionPortrait4: '4. Recherche Chicken\nRoad 2'.toUpperCase(),
        bonusLandscape: 'Bonus jusqu’à 1 500 € + 250\nTours gratuits'.toUpperCase(),
        bonusPortrait: 'Bonus jusqu’à\n1 500 € + 250\nTours gratuits'.toUpperCase(),
        downloadButton: 'Télécharger'.toUpperCase()
    },
    ES: {
        goButtonText: '¡VAMOS!',
        cashoutButtonText: 'RETIRAR',
        cashoutButtonCurrency: 'EUR',
        superJackpot: '¡SÚPER\nJackpot!',
        instructionLandscape1: '1. Descargue la aplicación'.toUpperCase(),
        instructionPortrait1: '1. Descargue la aplicación'.toUpperCase(),
        instructionLandscape2: '2. Regístrese'.toUpperCase(),
        instructionPortrait2: '2. Regístrese'.toUpperCase(),
        instructionLandscape3: '3. Realice un depósito y reciba un bono\nde hasta 1500 euros'.toUpperCase(),
        instructionPortrait3: '3. Realice un depósito y\nreciba un bono\nde hasta 1500 euros'.toUpperCase(),
        instructionLandscape4: '4. Busque Chicken Road 2\nen el buscador'.toUpperCase(),
        instructionPortrait4: '4. Busque Chicken Road 2\nen el buscador'.toUpperCase(),
        bonusLandscape: 'Bono de hasta 1 500 € + 250\nGiros gratis'.toUpperCase(),
        bonusPortrait: 'Bono de hasta\n1 500 € + 250\nGiros gratis'.toUpperCase(),
        downloadButton: 'Descargar'.toUpperCase()
    },
    IT: {
        goButtonText: 'VAI!',
        cashoutButtonText: 'Incassa'.toUpperCase(),
        cashoutButtonCurrency: 'EUR',
        superJackpot: 'SUPER\nJACKPOT!',
        instructionLandscape1: '1. Scarica l’app'.toUpperCase(),
        instructionPortrait1: '1. Scarica l’app'.toUpperCase(),
        instructionLandscape2: '2. Registrati'.toUpperCase(),
        instructionPortrait2: '2. Registrati'.toUpperCase(),
        instructionLandscape3: '3. Effettua un deposito e ricevi un\nbonus fino a 1500 euro'.toUpperCase(),
        instructionPortrait3: '3. Effettua un deposito\ne ricevi un bonus\nfino a 1500 euro'.toUpperCase(),
        instructionLandscape4: '4. Cerca Chicken Road 2\nnella ricerca'.toUpperCase(),
        instructionPortrait4: '4. Cerca Chicken Road 2\nnella ricerca'.toUpperCase(),
        bonusLandscape: 'Bonus fino a 1 500 € + 250\nGiri gratuiti'.toUpperCase(),
        bonusPortrait: 'Bonus fino a\n1 500 € + 250\nGiri gratuiti'.toUpperCase(),
        downloadButton: 'Scarica'.toUpperCase()
    },
    DE: {
        goButtonText: 'LOS!',
        cashoutButtonText: 'Auszahlen'.toUpperCase(),
        cashoutButtonCurrency: 'EUR',
        superJackpot: 'SUPER\nJACKPOT!',
        instructionLandscape1: '1. Laden Sie die App herunter'.toUpperCase(),
        instructionPortrait1: '1. Laden Sie die App herunter'.toUpperCase(),
        instructionLandscape2: '2. Registrieren Sie sich'.toUpperCase(),
        instructionPortrait2: '2. Registrieren Sie sich'.toUpperCase(),
        instructionLandscape3: '3. Zahlen Sie ein und erhalten Sie\neinen Bonus von bis zu 1500 Euro'.toUpperCase(),
        instructionPortrait3: '3. Zahlen Sie ein und\nerhalten Sie einen Bonus\nvon bis zu 1500 Euro'.toUpperCase(),
        instructionLandscape4: '4. Suchen Sie in der Suche nach\nChicken Road 2'.toUpperCase(),
        instructionPortrait4: '4. Suchen Sie in der Suche nach\nChicken Road 2'.toUpperCase(),
        bonusLandscape: 'Bonus von bis zu 1 500 €\n+ 250 Freispiele'.toUpperCase(),
        bonusPortrait: 'Bonus von\nbis zu 1 500 €\n+ 250 Freispiele'.toUpperCase(),
        downloadButton: 'Download'.toUpperCase()
    },
    NL: {
        goButtonText: 'GA!',
        cashoutButtonText: 'Uitbetalen'.toUpperCase(),
        cashoutButtonCurrency: 'EUR',
        superJackpot: 'SUPER\nJACKPOT!',
        instructionLandscape1: '1. Download de app'.toUpperCase(),
        instructionPortrait1: '1. Download de app'.toUpperCase(),
        instructionLandscape2: '2. Registreer je'.toUpperCase(),
        instructionPortrait2: '2. Registreer je'.toUpperCase(),
        instructionLandscape3: '3. Doe een storting en ontvang een bonus\ntot 1500 euro'.toUpperCase(),
        instructionPortrait3: '3. Doe een storting en\nontvang een bonus\ntot 1500 euro'.toUpperCase(),
        instructionLandscape4: '4. Zoek naar Chicken Road 2 in de\nzoekbalk'.toUpperCase(),
        instructionPortrait4: '4. Zoek naar Chicken Road 2\nin de zoekbalk'.toUpperCase(),
        bonusLandscape: 'Bonus tot 1500€ + 250\nGRATIS SPINS'.toUpperCase(),
        bonusPortrait: 'Bonus\ntot 1500€ + 250\nGRATIS SPINS'.toUpperCase(),
        downloadButton: 'Downloaden'.toUpperCase()
    }
};

export function getLocalizedString(language: Language, key: keyof LocalizationStrings): string {
    return localizations[language][key];
}
