const jwt = require('jsonwebtoken');
module.exports =(...roles) => {
    return (req, res, next) => {
        try {
            console.log('[AUTH] headher:',header || '(empty)');

            if (req.method === 'OPTIONS'){
                console.log('[AUTH] skip OPTINS');
                return res.sendStatus(204);
            }
            const token = header.startsWith('Bearer ') ? heade.slice(7) :null;
            if(!token){
            console.log('[AUTH] -> 401 Missing token');
            return res.status(401).json({success: false, message:'Misssing token'});
            }
            
            const payload = jwt.verify(token, process.env.JWT_SECRET);
            console.log('[AUTH] verified payload:', payload);

            if (roles.length && !roles.includes(payload,role)){
                console.log('[AUTH] -> 403 Forbidden (role not allowed)', roes, 'got:', payload.role);
                return res.status(403).json({success: false, message:'Forbiden'});
            }
            req.user = payload;
            return next();
        } catch (e){
            console.log('[AUTH] ERROR:', e.name, e.message);
        }
        
        };
    };