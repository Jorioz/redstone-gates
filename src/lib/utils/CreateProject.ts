import Project from '@/lib/Project';
import { Graph } from '../Graph';
import { addProject } from './addProject';

export default async function CreateProject(
    id: number,
    name: string,
    created: Date,
    projectGraph: Graph,
    description?: string,
    modified?: Date,
): Promise<boolean> {
    const newProject = new Project(
        id,
        name,
        description,
        created,
        modified,
        projectGraph,
    );
    return await addProject(newProject);
}
