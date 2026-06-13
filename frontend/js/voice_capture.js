// Voice capture and AI detection functionality
class VoiceCapture {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.isRecording = false;
    this.voiceDetectionResult = null;
  }

  async startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
        await this.analyzeVoice(audioBlob);
      };

      this.mediaRecorder.start();
      this.isRecording = true;
      console.log('Voice recording started');
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  }

  stopRecording() {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.stop();
      this.isRecording = false;
      console.log('Voice recording stopped');

      // Stop audio stream
      this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
  }

  async analyzeVoice(audioBlob) {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'interview_audio.wav');

      const response = await fetch('/api/interview/detect-ai-voice', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        this.voiceDetectionResult = {
          isAI: data.voice_detection.is_ai,
          voiceType: data.voice_detection.voice_type,
          confidence: data.voice_detection.confidence,
          analysis: data.voice_detection.analysis,
          clarity: data.voice_quality.clarity,
          naturalSpeechScore: data.voice_quality.natural_speech_score,
          backgroundNoise: data.voice_quality.background_noise
        };

        console.log('Voice Analysis Result:', this.voiceDetectionResult);
        this.updateVoiceDisplay();
        return this.voiceDetectionResult;
      } else {
        console.error('Voice detection failed:', data.error);
      }
    } catch (error) {
      console.error('Error analyzing voice:', error);
    }
  }

  updateVoiceDisplay() {
    if (!this.voiceDetectionResult) return;

    // Update voice detection card in monitor grid
    const voiceCard = document.getElementById('voice-detection-card');
    if (voiceCard) {
      const result = this.voiceDetectionResult;
      const statusColor = result.isAI ? '#ef4444' : '#22c55e';
      const statusText = result.isAI ? 'AI Detected' : 'Human Verified';

      voiceCard.innerHTML = `
        <div class="monitor-content">
          <div class="monitor-label">Voice Detection</div>
          <div class="monitor-value" style="color: ${statusColor};">
            ${statusText}
          </div>
          <div class="monitor-stat">
            Confidence: ${(result.confidence * 100).toFixed(1)}%
          </div>
          <div class="monitor-stat">
            Clarity: ${(result.clarity * 100).toFixed(1)}%
          </div>
        </div>
      `;
    }
  }

  getResult() {
    return this.voiceDetectionResult;
  }

  isRecordingActive() {
    return this.isRecording;
  }
}

// Global instance
const voiceCapture = new VoiceCapture();
