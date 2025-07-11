import Project from '../Project';

export function getProject(id: string) {
    try {
        const projectJSON = localStorage.getItem(id);
        if (!projectJSON) {
            return null;
        }
        const projectObject = JSON.parse(projectJSON) as Project;
        return projectObject;
    } catch (error) {
        console.error('Error getting project:', error);
        return null;
    }
}
