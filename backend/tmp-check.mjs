import dotenv from 'dotenv';
dotenv.config({});
import connectDB from './config/database.js';
import { getMessage } from './controllers/messageController.js';

await connectDB();

const req = {
  params: { id: '6a646384e98bbbf0bd6bd190' },
  id: '6a6f3132b2f867053832a6f1'
};
const res = {
  status(code) {
    console.log('status', code);
    return this;
  },
  json(payload) {
    console.log('json', payload);
  }
};

await getMessage(req, res);
