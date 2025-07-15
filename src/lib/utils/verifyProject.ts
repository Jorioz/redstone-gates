interface verifyProjectIDParams {
    key: string;
}

export default function verifyProject({ key }: verifyProjectIDParams) {
    try {
        const projectJSON = localStorage.getItem(key);
        if (!projectJSON) {
            return false;
        }

        const projectObject = JSON.parse(projectJSON);
        if (!projectObject || typeof projectObject.id === 'undefined') {
            console.warn(`Invalid Project: ${key} has no ID Value`);
            return false;
        }

        const isProjectIdMatch = projectObject.id.toString() === key;
        const isIdValidLength = /^\d{6}$/.test(key);

        return isProjectIdMatch && isIdValidLength;
    } catch (error) {
        console.error(`Error verifying project with key "${key}":`, error);
        return false;
    }
}
