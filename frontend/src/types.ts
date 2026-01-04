// src/types.ts
export interface Shot {
    id: number;
    camera_angle: string;
    action_prompt: string;
    dialogue?: string;
}

export interface Scene {
    id: number;
    location: string;
    mood: string;
    shots: Shot[];
}

export interface Character {
    id: string;
    name: string;
    visual_prompt: string;
}

export interface ProjectMetadata {
    topic: string;
    total_scenes: number;
    style_tags: string[];
}

export interface Project {
    project_id: string;
    metadata: ProjectMetadata;
    characters: Character[];
    scenes: Scene[];
}
