import Baggage from "../models/baggage.js"


export const create = async (data) => {
    const result = await Baggage.create(data);
    return result;
}

export const getAll = async (tripId, userId) => {
    const result = await Baggage.find({ user: userId, trip: tripId });

    return result;
}

export const getById = async (baggageId, userId) => {
    const result = await Baggage.findOne({_id: baggageId, user: userId});

    if ( !result ){
        throw new NotFoundError("Baggage not found");
    }

    return result;
}

export const updateById = async (baggageId, userId, data) => {
    const result = await Baggage.findOneAndUpdate({_id: baggageId, user: userId}, data);

    if ( !result ){
        throw new NotFoundError("Baggage not found");
    }

    return result;
}

export const deleteById = async (baggageId, userId) => {
    const result = await Baggage.findOneAndDelete({_id: baggageId, user: userId});

    if ( !result ){
        throw new NotFoundError("Baggage not found");
    }

    return result;
}