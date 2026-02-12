const fs = require('fs');
const path = require('path');
const pg = require('pg');
const dotenv = require('dotenv');

const resultFile = path.resolve(process.cwd(), 'verification_result.txt');

try {
    dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

    const client = new pg.Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    client.connect()
        .then(async () => {
            try {
                await client.query('SELECT count(*) FROM donors');
                fs.writeFileSync(resultFile, 'SUCCESS: Donors table exists.');
                console.log('SUCCESS');
            } catch (err) {
                fs.writeFileSync(resultFile, 'FAILURE: ' + err.message);
                console.error(err);
                process.exit(1);
            } finally {
                await client.end();
            }
        })
        .catch(err => {
            fs.writeFileSync(resultFile, 'CONNECTION FAILURE: ' + err.message);
            process.exit(1);
        });

} catch (err) {
    fs.writeFileSync(resultFile, 'SETUP FAILURE: ' + err.message);
    process.exit(1);
}
