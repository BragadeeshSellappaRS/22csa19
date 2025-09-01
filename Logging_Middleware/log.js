const URL = 'http://20.244.56.144/evaluation-service/logs';

async function Log(stack, level, pkg, message) {
    try {
        await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stack, level, package: pkg, message })
        });
    } catch (err) {
        console.error('Logging failed:', err);
    }
}

const log = async (req, res, next) => {
    await Log("backend","info","middleware",`Request: ${req.method} ${req.originalUrl}`);
    next();
};
export default log;