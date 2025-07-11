import { Graph } from './Graph';

export interface ProjectProps {
    id: number;
    name: string;
    description?: string;
    created: Date;
    modified: Date | undefined;
    projectGraph: Graph;
}

export default class Project implements ProjectProps {
    constructor(
        public id: number,
        public name: string,
        public description: string = '',
        public created: Date = new Date(),
        public modified: Date | undefined = undefined,
        public projectGraph: Graph,
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.created = created;
        this.modified = modified;
        this.projectGraph = projectGraph;
    }
}
