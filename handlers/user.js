import { Router } from "express";
import { createUserValidator, updateUserValidator } from "../validators/user.js";
import { create, deleteById, getAll, getById, updateById } from "../services/user.js";


export const USER_HANDLER = Router();

USER_HANDLER.post( "/" , createUserValidator, async (req, res, next) => {
    try {
        const user = await create(req.body);
        res.status(201).json(user);

    } catch (error) {
        console.log(error);
        next(error);
    }
} )

USER_HANDLER.get( "/" , async (req, res, next) => {
    try {
        const user = await getAll();
        res.status(200).json(user);
        
    } catch (error) {
        console.log(error);
        next(error);
    }
} )

USER_HANDLER.get( "/:userId" , async (req, res, next) => {
    try {
        const user = await getById(req.params.userId);
        res.status(200).json(user);
        
    } catch (error) {
        console.log(error);
        next(error);
    }
} )

USER_HANDLER.patch( "/:userId" , updateUserValidator, async (req, res, next) => {
    try {
        const user = await updateById(req.params.userId, req.body);
        res.status(200).json(user);
        
    } catch (error) {
        console.log(error);
        next(error);
    }
} )

USER_HANDLER.delete( "/:userId" , async (req, res, next) => {
    try {
        const user = await deleteById(req.params.userId);
        res.status(200).json(user);
        
    } catch (error) {
        console.log(error);
        next(error);
    }
} )
