
import authmiddleware from '../midleware/auth.js';
import mongoose from 'mongoose';
import accountmodel from '../model/account.js';
import express from 'express';
const accountrouter = express.Router();

accountrouter.get('/totalbalance',authmiddleware, async (req, res) => {
    const accounts = await accountmodel.find({ userid : req.userid });
    let totalBalance = 0;
    accounts.forEach(account => {
        totalBalance += account.balance;
    });

    res.json({
        totalbalance: totalBalance
    });
});

accountrouter.get('/balance', authmiddleware, async (req, res) => {
    const user = req.userid;
    const account_id = req.query.account_id;
    const account = await accountmodel.findOne({ user, _id: account_id });

    if (!account) {
        return res.status(404).json({ message: 'Account not found' });
    }

    res.json({
        balance: account.balance
    });
});

accountrouter.post('/transfer', authmiddleware, async (req, res) => {
    const { amount, toid } = req.body;
    const transferAmount = Number(amount);

    if (!toid || Number.isNaN(transferAmount) || transferAmount <= 0) {
        return res.status(400).json({ message: 'Invalid transfer request' });
    }

    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        const fromAccount = await accountmodel.findOne({ user: req.userid }).session(session);
        if (!fromAccount) {
            await session.abortTransaction();
            return res.status(404).json({
                 message: 'Your account was not found'
                 });
        }

        if (fromAccount.balance < transferAmount) {
            await session.abortTransaction();
            return res.status(400).json({ 
                message: 'Insufficient balance' 
            });
        }

        const toAccount = await accountmodel.findOne({
            $or: [
                { _id: toid },
                { user: toid }
            ]
        }).session(session);

        if (!toAccount) {
            await session.abortTransaction();
            return res.status(404).json({ message: 'Target account not found' });
        }

        fromAccount.balance -= transferAmount;
        toAccount.balance += transferAmount;

        await fromAccount.save({ session });
        await toAccount.save({ session });

        await session.commitTransaction();
        res.json({ message: 'Transaction has been completed' });
    } catch (error) {
        await session.abortTransaction();
        res.status(500).json({ message: 'Transfer failed', error: error.message });
    } finally {
        session.endSession();
    }
});

export default accountrouter;
