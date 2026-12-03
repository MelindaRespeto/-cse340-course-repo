import { addVolunteer, removeVolunteer } from '../models/volunteers.js';

const processVolunteer = async (req, res) => {
    const projectId = parseInt(req.params.id, 10);
    const userId = req.session.user.id;

    if (Number.isNaN(projectId)) {
        req.flash('error', 'Invalid project.');
        return res.redirect('/projects');
    }

    try {
        const added = await addVolunteer(userId, projectId);

        if (added) {
            req.flash('success', 'Thank you for volunteering!');
        } else {
            req.flash('error', 'You are already volunteering for this project.');
        }
    } catch (error) {
        console.error('Error adding volunteer:', error);
        req.flash('error', 'Could not sign you up for this project.');
    }

    res.redirect(`/project/${projectId}`);
};

const processRemoveVolunteer = async (req, res) => {
    const projectId = parseInt(req.params.id, 10);
    const userId = req.session.user.id;

    if (Number.isNaN(projectId)) {
        req.flash('error', 'Invalid project.');
        return res.redirect('/projects');
    }

    try {
        const removed = await removeVolunteer(userId, projectId);

        if (removed) {
            req.flash('success', 'You are no longer volunteering for this project.');
        } else {
            req.flash('error', 'You were not volunteering for this project.');
        }
    } catch (error) {
        console.error('Error removing volunteer:', error);
        req.flash('error', 'Could not remove you from this project.');
    }

    if (req.body.returnTo === 'dashboard') {
        return res.redirect('/dashboard');
    }
    if (req.body.returnTo === 'dashboard') {
        return res.redirect('/dashboard');
    }
    res.redirect(`/project/${projectId}`);
};

export { processVolunteer, processRemoveVolunteer };