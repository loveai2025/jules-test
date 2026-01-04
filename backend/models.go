package main

// ScreenJSON structures based on the report
type Project struct {
	ID       string                 `json:"project_id"`
	Metadata ProjectMetadata        `json:"metadata"`
	Characters []Character          `json:"characters"`
	Scenes   []Scene                `json:"scenes"`
}

type ProjectMetadata struct {
	Topic       string   `json:"topic"`
	TotalScenes int      `json:"total_scenes"`
	StyleTags   []string `json:"style_tags"`
}

type Character struct {
	ID           string  `json:"id"`
	Name         string  `json:"name"`
	VisualPrompt string  `json:"visual_prompt"`
	LoraWeight   float64 `json:"lora_weight,omitempty"`
}

type Scene struct {
	ID        int    `json:"id"`
	Location  string `json:"location"` // e.g., "INT. OFFICE - DAY"
	Mood      string `json:"mood"`
	Shots     []Shot `json:"shots"`
}

type Shot struct {
	ID           int    `json:"id"`
	CameraAngle  string `json:"camera_angle"`
	ActionPrompt string `json:"action_prompt"`
	Dialogue     string `json:"dialogue,omitempty"`
}
