package main

import (
	"fmt"
	"time"
)

// MockService simulates the LLM generation
type MockService struct{}

func NewMockService() *MockService {
	return &MockService{}
}

func (s *MockService) GenerateScript(topic string, sceneCount int) Project {
	// Mock Characters
	chars := []Character{
		{
			ID:           "char_001",
			Name:         "Alex",
			VisualPrompt: "30yo male, sharp suit, cybernetic eye",
			LoraWeight:   0.8,
		},
		{
			ID:           "char_002",
			Name:         "Sarah",
			VisualPrompt: "25yo female, hacker attire, neon hair",
			LoraWeight:   0.7,
		},
	}

	// Mock Scenes
	scenes := make([]Scene, 0)
	for i := 1; i <= sceneCount; i++ {
		shots := []Shot{
			{
				ID:           1,
				CameraAngle:  "Wide Shot",
				ActionPrompt: fmt.Sprintf("Scene %d opens with a view of the city.", i),
				Dialogue:     "",
			},
			{
				ID:           2,
				CameraAngle:  "Close Up",
				ActionPrompt: "Alex looks concerned.",
				Dialogue:     "We are running out of time.",
			},
		}

		scenes = append(scenes, Scene{
			ID:       i,
			Location: "EXT. CYBER CITY - NIGHT",
			Mood:     "Tense",
			Shots:    shots,
		})
	}

	return Project{
		ID: fmt.Sprintf("proj_%d", time.Now().Unix()),
		Metadata: ProjectMetadata{
			Topic:       topic,
			TotalScenes: sceneCount,
			StyleTags:   []string{"Cyberpunk", "Thriller"},
		},
		Characters: chars,
		Scenes:     scenes,
	}
}
