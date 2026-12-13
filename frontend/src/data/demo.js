// DEMO DATA ONLY – no real AI detection is performed anywhere in this prototype.
export const analyses = [
  { id: 'demo-001', file: 'ceo_voicemail.mp4', date: '2026-12-10', type: 'Audio + Video', status: 'Suspicious', video: 82, audio: 91, trigger: 'Both modalities',
    notes: ['Lip movement does not line up with the speech timing in several segments.', 'Voice spectrum shows uniform, synthetic-like harmonics.', 'Blink rate is lower than expected for natural footage.'] },
  { id: 'demo-002', file: 'bank_call_recording.wav', date: '2026-12-09', type: 'Audio', status: 'Suspicious', video: null, audio: 74, trigger: 'Audio',
    notes: ['Breathing and background noise repeat in a loop.', 'Pitch changes are smoother than typical human speech.'] },
  { id: 'demo-003', file: 'interview_clip.mp4', date: '2026-12-07', type: 'Video', status: 'Clear', video: 18, audio: null, trigger: 'None',
    notes: ['Facial texture and lighting are consistent across frames.', 'No visible blending artefacts around the face.'] },
  { id: 'demo-004', file: 'meeting_audio.mp3', date: '2026-12-05', type: 'Audio', status: 'Clear', video: null, audio: 12, trigger: 'None',
    notes: ['Natural pauses and room noise present.'] },
  { id: 'demo-005', file: 'support_agent.mp4', date: '2026-12-02', type: 'Audio + Video', status: 'Review', video: 46, audio: 58, trigger: 'Audio',
    notes: ['Audio shows mild irregularities; manual review is recommended.', 'Video appears consistent.'] },
]
export const combined = a => {
  const v = [a.video, a.audio].filter(x => x !== null)
  return Math.round(Math.max(...v) * 0.7 + (v.reduce((s, x) => s + x, 0) / v.length) * 0.3)
}
export const level = s => (s >= 70 ? 'high' : s >= 40 ? 'mid' : 'low')
