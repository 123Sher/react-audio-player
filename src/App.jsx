import './App.css'
import tracks from './tracks';
import AudioPlayer from './components/audioPlayer.component';

function App() {

  return (
    <div>
      <AudioPlayer tracks={tracks} />
    </div>
  )
}

export default App
