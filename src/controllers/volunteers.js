import { addVolunteer } from '../models/volunteers.js';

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

export { processVolunteer };