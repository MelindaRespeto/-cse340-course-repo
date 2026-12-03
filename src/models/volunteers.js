import db from '../../database/index.js';

// Sign a user up for a project.
// ON CONFLICT DO NOTHING means signing up twice does not cause an error.
// Returns true if a new signup was created, false if it already existed.
const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO public.volunteer (user_id, project_id)
        VALUES ($1, $2)
        ON CONFLICT (user_id, project_id) DO NOTHING
        RETURNING user_id
    `;
    const result = await db.query(query, [userId, projectId]);
    return result.rows.length > 0;
};

// Remove a user's signup for a project.
// Returns true if a signup was removed, false if there was none.
const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM public.volunteer
        WHERE user_id = $1 AND project_id = $2
        RETURNING user_id
    `;
    const result = await db.query(query, [userId, projectId]);
    return result.rows.length > 0;
};

// Get all projects a user has volunteered for, soonest first.
const getProjectsByUser = async (userId) => {
    const query = `
        SELECT p.project_id,
               p.title,
               p.description,
               p.location,
               p.project_date,
               o.name AS organization_name,
               v.volunteered_at
        FROM public.volunteer v
        JOIN public.project p ON v.project_id = p.project_id
        JOIN public.organization o ON p.organization_id = o.organization_id
        WHERE v.user_id = $1
        ORDER BY p.project_date ASC
    `;
    const result = await db.query(query, [userId]);
    return result.rows;
};

// Check whether a user is already volunteering for a project.
const isVolunteer = async (userId, projectId) => {
    const query = `
        SELECT 1
        FROM public.volunteer
        WHERE user_id = $1 AND project_id = $2
    `;
    const result = await db.query(query, [userId, projectId]);
    return result.rows.length > 0;
};

export { addVolunteer, removeVolunteer, getProjectsByUser, isVolunteer };