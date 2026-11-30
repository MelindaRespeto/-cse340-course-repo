export const requireLogin = (req, res, next) => {
    if (req.session.user) return next();
    req.flash('error', 'Please log in to view that page.');
    res.redirect('/login');
};

export const requireRole = (role) => (req, res, next) => {
    if (req.session.user?.role === role) return next();
    req.flash('error', 'You do not have permission to view that page.');
    res.redirect('/dashboard');
};