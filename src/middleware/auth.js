export const requireLogin = (req, res, next) => {
    if (req.session.user) return next();
    req.flash('error', 'Please log in to view that page.');
    res.redirect('/login');
};

export const requireRole = (role) => (req, res, next) => {
    // Not logged in: send to the login page
    if (!req.session.user) {
        req.flash('error', 'You must be logged in to access this page.');
        return res.redirect('/login');
    }

    // Logged in but wrong role: send to the dashboard
    if (req.session.user.role !== role) {
        req.flash('error', 'You do not have permission to access this page.');
        return res.redirect('/dashboard');
    }

    next();
};