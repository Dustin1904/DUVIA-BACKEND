const express = require("express");
const router = express.Router();
const admin = require("../Firebase/admin");

// Verificar si el token es valido desde el frontend
router.post("/verify-token", async (req, res) => {
    const { token } = req.body;
    try {
        const decodedToken = await admin.auth().verifyIdToken(token);
        res.status(200).json({ valid: true, uid: decodedToken.uid });
    } catch (error) {
        res.status(401).json({ valid: false, error: error.message });
    }
});

module.exports = router;