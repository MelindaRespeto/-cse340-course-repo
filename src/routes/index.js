import express from 'express';

import { showHomePage } from '../controllers/home.js';
import {
    showOrganizationsPage,
    showOrganizationDetailsPage,
    showNewOrganizationForm,
    processNewOrganizationForm,
    showEditOrganizationForm,
    processEditOrganizationForm,
    organizationValidation
} from '../controllers/organizations.js';
import {
    showProjectsPage,
    showProjectDetailsPage,
    projectValidation,
    showNewProjectForm,
    processNewProjectForm,
    showEditProjectForm,
    processEditProjectForm
} from '../controllers/projects.js';
import {
    showCategoriesPage,
    showCategoryDetailsPage,
    categoryValidation,
    showNewCategoryForm,
    processNewCategoryForm,
    showEditCategoryForm,
    processEditCategoryForm
} from '../controllers/categories.js';
import {
    showUserRegistrationForm,
    processUserRegistrationForm,
    showLoginForm,
    processLogin,
    processLogout,
    showDashboard,
    showUsersPage
} from '../controllers/users.js';
import { processVolunteer, processRemoveVolunteer } from '../controllers/volunteers.js';
import { requireLogin, requireRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', showHomePage);

router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);

// Create organization
router.get('/new-organization', showNewOrganizationForm);
router.post('/new-organization', organizationValidation, processNewOrganizationForm);

// Edit organization
router.get('/edit-organization/:id', showEditOrganizationForm);
router.post('/edit-organization/:id', organizationValidation, processEditOrganizationForm);

router.get('/projects', showProjectsPage);
router.get('/project/:id', showProjectDetailsPage);

// Create project
router.get('/new-project', showNewProjectForm);
router.post('/new-project', projectValidation, processNewProjectForm);

// Edit project
router.get('/edit-project/:id', showEditProjectForm);
router.post('/edit-project/:id', projectValidation, processEditProjectForm);

router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);

// Create category
router.get('/new-category', showNewCategoryForm);
router.post('/new-category', categoryValidation, processNewCategoryForm);

// Edit category
router.get('/edit-category/:id', showEditCategoryForm);
router.post('/edit-category/:id', categoryValidation, processEditCategoryForm);

// User registration
router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);

// Login and logout
router.get('/login', showLoginForm);
router.post('/login', processLogin);
router.get('/logout', processLogout);

// Protected routes
router.get('/dashboard', requireLogin, showDashboard);
router.get('/users', requireLogin, requireRole('admin'), showUsersPage);

// Volunteer for a project (logged-in users only)
router.post('/project/:id/volunteer', requireLogin, processVolunteer);

// Remove yourself as a volunteer (logged-in users only)
router.post('/project/:id/unvolunteer', requireLogin, processRemoveVolunteer);

export default router;