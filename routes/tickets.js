var express = require('express');
var router = express.Router();
const { isAuthenticated, isAuthorized, isAdmin } = require('../middlewares/middleware.js');
const TicketService = require('../services/TicketService');
const db = require('../models');
const ticketService = new TicketService(db);

router.post('/', isAuthenticated, async function(req, res, next)
{
    try
    {
        const { journeyId, fromStationId, toStationId } = req.body;
    
        const tickets = await ticketService.makeTicket
        ({
            userId: req.user.id,
            journeyId,
            fromStationId,
            toStationId
        });

        return res.status(200).json({ "status": "success", "statuscode": 200,
        "data": {"result": "Your ticket is reserved!"}, tickets });
    }
    catch(err)
    {
        return next(err);
    }
});


// Postman URL-example: http://localhost:3000/tickets/price?journeyId=1&fromStationId=1&toStationId=4
router.get('/price', async function(req, res, next)
{
    try
    {
        // Query-parametere er da disse: journeyId=1&fromStationId=1&toStationId=4
        // journeyId er da 1, fromStationId er også 1, toStationId er 4
        const { journeyId, fromStationId, toStationId } = req.query;

        const result = await ticketService.calculatePrice(
            journeyId,
            fromStationId,
            toStationId
        );

        return res.status(200).json(
        {
            status: "success",
            statuscode: 200,
            data: result
        });
    }
    catch(err)
    {
        return next(err);
    }
});


router.get('/:id', isAuthenticated, async function(req, res, next)
{
    try
    {
        const id = req.params.id;

        const ticket = await ticketService.getTicket(id, req.user.id);

        return res.status(200).json({ "status": "success", "statuscode": 200,
        "data": {"result": "Here is your ticket"}, ticket });
    }
    catch(err)
    {
        return next(err);
    }
});


module.exports = router;