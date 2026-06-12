const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = require('./utils/connectDB');
const Client = require('./models/Client');
const Consultation = require('./models/Consultation');

dotenv.config();

async function connectToDatabase() {
  const configuredUri = process.env.MONGO_URI;

  if (configuredUri) {
    try {
      await connectDB(configuredUri);
      return null;
    } catch (error) {
      process.stdout.write(`Falling back to in-memory MongoDB: ${error.message}\n`);
    }
  }

  const memoryServer = await MongoMemoryServer.create();
  await connectDB(memoryServer.getUri());
  return memoryServer;
}

async function seed() {
  const memoryServer = await connectToDatabase();

  await Consultation.deleteMany({});
  await Client.deleteMany({});

  const clients = await Client.create([
    {
      name: 'Aanya Sharma',
      email: 'aanya@example.com',
      phone: '555-0101',
      dob: new Date('1991-04-12'),
      notes: 'Interested in career timing and relocation.'
    },
    {
      name: 'Rohan Mehta',
      email: 'rohan@example.com',
      phone: '555-0102',
      dob: new Date('1988-08-27'),
      notes: 'Regular monthly transit reviews.'
    },
    {
      name: 'Priya Kapoor',
      email: 'priya@example.com',
      phone: '555-0103',
      dob: new Date('1995-11-03'),
      notes: 'Relationship-focused consultation client.'
    },
    {
      name: 'Kabir Singh',
      email: 'kabir@example.com',
      phone: '555-0104',
      dob: new Date('1990-01-18'),
      notes: 'Requested yearly solar return planning.'
    },
    {
      name: 'Mira Patel',
      email: 'mira@example.com',
      phone: '555-0105',
      dob: new Date('1993-06-30'),
      notes: 'Tracking family and finance themes.'
    }
  ]);

  const [aanya, rohan, priya, kabir, mira] = clients;

  await Consultation.create([
    {
      clientId: aanya._id,
      date: new Date('2026-05-18T10:00:00Z'),
      type: 'natal',
      summary: 'Reviewed tenth house emphasis and recommended a three-month career strategy.',
      followUpDate: new Date('2026-06-14T10:00:00Z')
    },
    {
      clientId: aanya._id,
      date: new Date('2026-03-10T10:00:00Z'),
      type: 'transit',
      summary: 'Discussed Saturn transit implications for project discipline.',
      followUpDate: new Date('2026-04-01T10:00:00Z')
    },
    {
      clientId: rohan._id,
      date: new Date('2026-05-22T11:00:00Z'),
      type: 'synastry',
      summary: 'Reviewed partner compatibility and communication patterns.',
      followUpDate: new Date('2026-06-16T11:00:00Z')
    },
    {
      clientId: rohan._id,
      date: new Date('2026-02-14T11:00:00Z'),
      type: 'transit',
      summary: 'Mapped a six-week window for contract negotiation.',
      followUpDate: new Date('2026-03-01T11:00:00Z')
    },
    {
      clientId: priya._id,
      date: new Date('2026-05-29T09:30:00Z'),
      type: 'solar return',
      summary: 'Prepared annual themes around creative work and home life.',
      followUpDate: new Date('2026-06-13T09:30:00Z')
    },
    {
      clientId: priya._id,
      date: new Date('2026-01-08T09:30:00Z'),
      type: 'natal',
      summary: 'Initial chart reading with focus on emotional needs and boundaries.',
      followUpDate: new Date('2026-02-05T09:30:00Z')
    },
    {
      clientId: kabir._id,
      date: new Date('2026-05-01T13:00:00Z'),
      type: 'solar return',
      summary: 'Reviewed annual priorities and personal growth themes.',
      followUpDate: new Date('2026-06-18T13:00:00Z')
    },
    {
      clientId: kabir._id,
      date: new Date('2026-04-09T13:00:00Z'),
      type: 'transit',
      summary: 'Discussed a shift in work rhythm and energy management.',
      followUpDate: new Date('2026-04-30T13:00:00Z')
    },
    {
      clientId: mira._id,
      date: new Date('2026-05-15T15:00:00Z'),
      type: 'natal',
      summary: 'Covered family cycles and long-term security indicators.',
      followUpDate: new Date('2026-06-12T15:00:00Z')
    },
    {
      clientId: mira._id,
      date: new Date('2026-03-21T15:00:00Z'),
      type: 'transit',
      summary: 'Explored timing for a property decision and budget planning.',
      followUpDate: new Date('2026-04-15T15:00:00Z')
    }
  ]);

  await mongoose.disconnect();

  if (memoryServer) {
    await memoryServer.stop();
  }

  process.stdout.write('Seed completed successfully\n');
}

seed().catch(async (error) => {
  process.stderr.write(`${error.message}\n`);
  await mongoose.disconnect();
  process.exit(1);
});