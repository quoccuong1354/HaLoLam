module.exports = async function signIn(page){
 if(!process.env.OWNER_USERNAME||!process.env.OWNER_PASSWORD)throw Error('Set test credentials for the local test server')
 await page.fill('#username',process.env.OWNER_USERNAME)
 await page.fill('#password',process.env.OWNER_PASSWORD)
 await page.click('#loginSubmit')
 await page.waitForSelector('.hero')
}
