import jwt from 'jsonwebtoken'
const secret = process.env.JWT_SECRET

export async function authMiddleware(req, res, next) {
    try {
        let token = req.headers.authorization
        console.log(token)

        if (token) {
            token = token.split(" ").pop().trim()
        }

        if (!token) {
            return res.status(401).json({ message: "no token found" })
        }

        const { data } = jwt.verify(token, secret);
        req.user = data
    }
    catch (e) {
        console.log(e)
        return res.status(401).json({ message: 'Invalid token!' });

    }

    next()

}