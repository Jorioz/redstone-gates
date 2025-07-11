import Project from '@/lib/Project';

export async function addProject(project: Project): Promise<boolean> {
    try {
        const projectID = project.id.toString();
        const projectJSON = JSON.stringify(project);
        if (!localStorage.getItem(projectID)) {
            localStorage.setItem(projectID, projectJSON);
            return true;
        } else {
            return false;
        }
    } catch (error) {
        console.error('Error Adding new Project to localStorage: ' + error);
        throw error;
    }
}
