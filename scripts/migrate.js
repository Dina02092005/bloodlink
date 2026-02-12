const fs = require('fs');
const path = require('path');
const pg = require('pg');
const dotenv = require('dotenv');

const logFile = path.resolve(process.cwd(), 'migration_log.txt');

function log(msg) {
    try {
        fs.appendFileSync(logFile, msg + '\n');
        console.log(msg);
    } catch (e) {
        console.log(msg);
    }
}

log('Starting migration...');

try {
    // Load env
    dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
        throw new Error('DATABASE_URL is missing in .env.local');
    }

    const client = new pg.Client({
        connectionString: connectionString,
        ssl: { rejectUnauthorized: false }
    });

    log('Connecting to database...');

    client.connect()
        .then(async () => {
            log('Connected successfully.');

            try {
                const schemaPath = path.resolve(process.cwd(), 'supabase_schema.sql');
                const schemaSql = fs.readFileSync(schemaPath, 'utf8');

                log('Running schema SQL...');
                await client.query(schemaSql);
                log('Schema applied successfully!');
            } catch (queryErr) {
                log('Query failed: ' + queryErr.message);
            } finally {
                await client.end();
                log('Disconnected.');
                process.exit(0);
            }
        })
        .catch(err => {
            log('Connection failed: ' + err.message);
            process.exit(1);
        });

} catch (err) {
    log('Setup failed: ' + err.message);
    process.exit(1);
}
