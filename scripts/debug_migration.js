const fs = require('fs');
const path = require('path');
const logFile = 'd:/BLOOD/debug_log.txt';

function log(msg) {
    try {
        fs.appendFileSync(logFile, msg + '\n');
        console.log(msg);
    } catch (e) {
        // ignore logging failure
    }
}

log('Step 1: Start');

try {
    log('Step 2: Require modules');
    const pg = require('pg');
    const dotenv = require('dotenv');
    log('Step 3: Modules required');

    log('Step 4: Load dotenv');
    // Hardcode path to avoid process.cwd() ambiguity if any
    const envPath = 'd:/BLOOD/.env.local';
    const result = dotenv.config({ path: envPath });
    if (result.error) {
        log('Dotenv error: ' + result.error.message);
    } else {
        log('Dotenv loaded');
    }

    const dbUrl = process.env.DATABASE_URL;
    log('Step 5: Check DATABASE_URL');
    if (!dbUrl) {
        log('Error: DATABASE_URL is missing!');
    } else {
        // Mask password for safety in log
        log('DATABASE_URL found: ' + dbUrl.replace(/:[^:@]+@/, ':***@'));
    }

    if (dbUrl) {
        log('Step 6: Create Client');
        const client = new pg.Client({
            connectionString: dbUrl,
            ssl: { rejectUnauthorized: false }
        });

        log('Step 7: Connect');
        client.connect()
            .then(() => {
                log('Step 8: Connected successfully!');
                client.end().then(() => log('Step 9: Disconnected'));
            })
            .catch(err => {
                log('Connection error: ' + err.message);
                log('Stack: ' + err.stack);
            });
    }

} catch (err) {
    log('Crash: ' + err.message);
    log('Stack: ' + err.stack);
}
