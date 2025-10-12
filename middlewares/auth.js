
export const checkSession = (req, res, next) => {
    if(req.session.user){
        next();
    } else {
        res.redirect('/login');
    }
}

export const isLogin = (req, res, next) => {
    if(req.session.user){
        const {username} = req.session.user;
        res.redirect('/home');
    } else {
        next();
    }
}