import bcrypt from 'bcrypt';
import { createUser, getAllUsers, findUserByEmail } from '../models/users.js';
import { getProjectsByUser } from '../models/volunteers.js';

const showUserRegistrationForm = (req, res) => {
    res.render('register', { title: 'Register' });
};

const processUserRegistrationForm = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Hash the password before saving it
        const passwordHash = await bcrypt.hash(password, 10);

        // Save the new user in the database
        const userId = await createUser(name, email, passwordHash);

        console.log('Registered user ID:', userId);
        res.redirect('/login');
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).send('Registration failed. Please try again.');
    }
};

const showLoginForm = (req, res) => {
    res.render('login', { title: 'Login' });
};

const processLogin = async (req, res) => {
    const { email, password } = req.body;
    const user = await findUserByEmail(email);

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        req.flash('error', 'Invalid email or password.');
        return res.redirect('/login');
    }

    req.session.user = {
        id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role_name
    };
    res.redirect('/dashboard');
};

const processLogout = (req, res) => {
    req.session.destroy(() => res.redirect('/login'));
};

const showDashboard = async (req, res) => {
    // Projects this user has volunteered for (shown on the dashboard)
    const projects = await getProjectsByUser(req.session.user.id);
    res.render('dashboard', { title: 'Dashboard', projects });
};

const showUsersPage = async (req, res) => {
    const users = await getAllUsers();
    res.render('users', { title: 'Users', users });
};

export {
    showUserRegistrationForm,
    processUserRegistrationForm,
    showLoginForm,
    processLogin,
    processLogout,
    showDashboard,
    showUsersPage
};