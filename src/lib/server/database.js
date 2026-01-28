const db = new Map();

export function getFlights(userid){
    return db.get(userid) ?? [];
}

export function createFlight(userId, from, to){
    const formattedFrom = Date.parse(from + "T00:00:00Z");
    const formattedTo = Date.parse(to + "T00:00:00Z");

    if(formattedFrom>formattedTo){
        throw new Error('Your departure date must be earlier than your return date!')
    }
    const flights = getFlights(userId) ?? [];
    if(flights) {
        const dublicate = flights.find(flight =>
            flight.from === formattedFrom && flight.to === formattedTo
        );
        if(dublicate)
            throw new Error('This flight already exist, try changing dates;)');

    }
    flights.push({
        id: crypto.randomUUID(),
        formattedFrom,
        formattedTo
    });
    db.set(userId, flights);
}