const jwt = require("jsonwebtoken")
const privateKey = "9127gbey2i17iaw"

const createToken = (payload) => {
    const token = jwt.sign(payload, privateKey, { expiresIn: '5h' })
    console.log("token berhasil dibuat")
    return token
}

const authorization = (req, res, next) => {
    const header = req.headers.authorization
    if (header) {
        // Memisahkan "Bearer" dari token aslinya
        const token = header.split(' ')[1];
        console.log(token); // Output: eyJhbGciOiJIUzI1Ni...
        try {
            const decode = jwt.verify(token, privateKey)
            console.log({ dataVerify: decode })
            req.user = decode
            next()
        }
        catch (err) {
            console.error(err.message)
            return res.status(404).json({
                code: 404,
                data: "invalid signature"
            })
        }
    }
    return
}

module.exports = { createToken, authorization }