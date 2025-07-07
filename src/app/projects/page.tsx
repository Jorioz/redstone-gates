"use client";
import React from "react";
import { Graph } from "@/lib/Graph";
import { useRouter } from "next/navigation";

const tempStorage = new Map<string, Graph>();

export default function page() {
    const router = useRouter();

    const createNewProject = () => {
        const projectId = Date.now().toString();
        const newGraph = new Graph();
        tempStorage.set(projectId, newGraph);
        router.push(`/projects/${projectId}`);
    };
    return (
        <div className="w-full min-h-svh flex items-center justify-center">
            <button
                className="bg-green-700 p-2 hover:bg-green-950 cursor-pointer"
                onClick={createNewProject}
            >
                Create Project
            </button>
        </div>
    );
}

export { tempStorage };
