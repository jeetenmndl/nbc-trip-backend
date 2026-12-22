import { NotFoundError } from "../errors/notFound.js";
import Trip from "../models/trip.js"

export const create = async (data) => {
    const result = await Trip.create(data);

    return result;
}

export const getAll = async (userId) => {
    const result = await Trip.find({user: userId});

    return result;
}

export const getById = async (tripId, userId) => {
    const result = await Trip.findOne({_id : tripId, user: userId});

    if ( !result ){
        throw new NotFoundError("Trip not found");
    }

    return result;
}

export const updateById = async (tripId, userId, data) => {
    const result = await Trip.findOneAndUpdate({_id : tripId, user: userId}, data);

    if ( !result ){
        throw new NotFoundError("Trip not found");
    }

    return result;
}

export const deleteById = async (tripId, userId) => {
    const result = await Trip.findOneAndDelete({_id : tripId, user: userId});

    if ( !result ){
        throw new NotFoundError("Trip not found or you do not have access.");
    }

    return result;
}
