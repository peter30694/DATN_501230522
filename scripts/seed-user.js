const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/user-mongoose');

function splitName(full) {
    const safe = (full || '').trim();
    if (!safe) return { firstName: 'User', lastName: 'Seed' };
    const parts = safe.split(/\s+/);
    if (parts.length === 1) return { firstName: parts[0], lastName: 'Seed' };
    const lastName = parts.pop();
    const firstName = parts.join(' ') || 'User';
    return { firstName, lastName };
}

async function main() {
    try {
        const uri = process.env.MONGODB_URI || process.env.DATABASE_URL;
        if (!uri) throw new Error('Missing MONGODB_URI/DATABASE_URL');
        await mongoose.connect(uri);

        const email = process.env.SEED_USER_EMAIL || 'user@example.com';
        const password = process.env.SEED_USER_PASSWORD || 'Password@123';
        const name = process.env.SEED_USER_NAME || 'Seed User';
        const { firstName, lastName } = splitName(name);

        let user = await User.findOne({ email });
        if (user) {
            console.log('User already exists:', email);
        } else {
            user = new User({
                name,
                firstName,
                lastName,
                email,
                password,
                role: 'user',
                status: 'active',
                favorites: []
            });
            await user.save();
            console.log('Created user:', { email, password, firstName, lastName });
        }

        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('Seed user failed:', err);
        try { await mongoose.disconnect(); } catch(e) {}
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}

module.exports = { main };
