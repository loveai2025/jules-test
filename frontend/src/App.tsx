import React, { useState } from 'react';
import axios from 'axios';
import { Camera, Film, User, Play, Loader2 } from 'lucide-react';
import { Project, Scene, Shot } from './types';

function App() {
  const [topic, setTopic] = useState('');
  const [sceneCount, setSceneCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [project, setProject] = useState<Project | null>(null);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/generate', {
        topic,
        scene_count: parseInt(sceneCount.toString()),
      });
      setProject(response.data);
    } catch (error) {
      console.error("Error generating script:", error);
      alert("Failed to generate script. Ensure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          AISDP: AI Short Drama Platform
        </h1>
        <p className="text-gray-400 mt-2">Enterprise-grade Script to Storyboard Engine</p>
      </header>

      {/* Input Section */}
      <div className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 mb-10">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter drama topic (e.g., 'Cyberpunk Revenge')"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <select
            className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={sceneCount}
            onChange={(e) => setSceneCount(Number(e.target.value))}
          >
            <option value={3}>3 Scenes</option>
            <option value={5}>5 Scenes</option>
            <option value={10}>10 Scenes</option>
          </select>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Play className="w-5 h-5" />}
            Generate Script
          </button>
        </div>
      </div>

      {/* Script View */}
      {project && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Metadata & Characters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 text-blue-300 flex items-center gap-2">
                 Info
              </h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p><span className="text-gray-500">Topic:</span> {project.metadata.topic}</p>
                <p><span className="text-gray-500">Scenes:</span> {project.metadata.total_scenes}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {project.metadata.style_tags.map(tag => (
                    <span key={tag} className="bg-gray-700 px-2 py-1 rounded text-xs">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gray-800 p-5 rounded-xl border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 text-purple-300 flex items-center gap-2">
                <User className="w-5 h-5" /> Characters
              </h3>
              <div className="space-y-4">
                {project.characters.map(char => (
                  <div key={char.id} className="text-sm">
                    <p className="font-bold text-white">{char.name}</p>
                    <p className="text-gray-400 text-xs mt-1">{char.visual_prompt}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scenes Timeline */}
          <div className="lg:col-span-3 space-y-8">
            {project.scenes.map((scene) => (
              <div key={scene.id} className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
                <div className="bg-gray-750 p-4 border-b border-gray-700 flex justify-between items-center bg-gray-900/50">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Film className="w-5 h-5 text-gray-400" />
                    SCENE {scene.id}: {scene.location}
                  </h2>
                  <span className="text-xs uppercase tracking-wider bg-gray-700 px-2 py-1 rounded text-gray-300">
                    {scene.mood}
                  </span>
                </div>

                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {scene.shots.map((shot) => (
                    <div key={shot.id} className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 hover:border-gray-500 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">
                          SHOT {shot.id}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Camera className="w-3 h-3" /> {shot.camera_angle}
                        </span>
                      </div>
                      <p className="text-gray-200 text-sm mb-3">{shot.action_prompt}</p>
                      {shot.dialogue && (
                        <div className="bg-gray-800 p-3 rounded border-l-2 border-green-500">
                          <p className="text-green-300 text-xs font-bold mb-1">DIALOGUE</p>
                          <p className="text-gray-300 italic text-sm">"{shot.dialogue}"</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}

export default App;
