import * as seed from './seed.json';
const db = new Map();

export function getFlights(userid){
    if(!db.get(userid)){
        let flights = [];
        seed.flights.forEach(flight => {
            if(flights.length > 0)
                flights = db.get(userid);
            flights.push({
                id: flight.id,
                from: flight.from,
                to: flight.to
            });
            db.set(userid, flights);
        });
    }
    return db.get(userid);
}


export function createFlight(userId, from, to){
    console.log("inside createFlight");
    const today = new Date();
    const todayString = today.toISOString().slice(0, 10);
    if(from === '')
        from = todayString;
    if(to === '')
        to = todayString;

    const formattedFrom = Date.parse(from + "T00:00:00Z");
    const formattedTo = Date.parse(to + "T00:00:00Z");

    console.log("To = ", to, " From = ", from);
    console.log("FormattedTo = ", formattedTo, " FormattedFrom = ", formattedFrom);
    console.log("Today = ", todayString);

    if(formattedFrom>formattedTo){
        throw new Error('Your departure date must be earlier than your return date!')
    }
    if(formattedFrom < Date.parse(todayString) || formattedTo < Date.parse(todayString)){
        throw new Error('Dates must be later or same than today')
    }
    const flights = getFlights(userId) ?? [];
    if(flights) {
        const dublicate = flights.find(flight =>
            (flight.from === formattedFrom && flight.to === formattedTo) || // round trip dublicate
            (flight.from === formattedFrom && to === null) // one way dublicate
        );
        if(dublicate)
            throw new Error('This flight already exist, try changing dates;)');

    }
    flights.push({
        id: crypto.randomUUID(),
        from: formattedFrom,
        to: formattedTo
    });
    db.set(userId, flights);
}