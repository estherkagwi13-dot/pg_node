import database from "../Db/database.js";
const payments = database.payments
let nextId= Math.max(...payments.map((p)=>p.id))+1

//get all payments

//get 1 payment

//filter payments with amount

//filter payments with order id/status

//update payment

//add payment

//delete payment
