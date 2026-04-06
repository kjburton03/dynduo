export const database = {
    heroes: [
        {
            id: 1,
            name: "Dynoguy",
            power: "Fire blasts"
        },
        {
            id: 2,
            name: "Hyperspeed",
            power: "Super speed"
        }
    ],
    villains: [
        {
            id: 1,
            name: "Kelly Mattox",
            power: "frozen tears"
        },
        {
            id: 2,
            name: "MC",
            power: "uselessness "
        },
        {
            id: 3,
            name: "Dr. Vile",
            power: "Mind control"
        }
    ]
}

export const getVillains = () => {
    return structuredClone(database.villains);
}