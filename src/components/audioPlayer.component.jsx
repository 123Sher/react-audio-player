

import AudioControl from './audioControl.component';
import '../styles.css'
import { useState,useRef, useEffect, useCallback } from 'react';

const AudioPlayer = ({tracks}) => {

    const [trackIndex,setTrackIndex] = useState(0)
   const [isPlaying,setIsPlaying] = useState(false);
   const [trackProgress,setTrackProgress] = useState("0");
   const [duration,setDuration] = useState(0);
    const {title,image,artist,audioSrc} = tracks[trackIndex];

    const audioRef = useRef(null);
    const intervalRef = useRef();   
    
    const startTimer = () => {
        clearInterval(intervalRef.current);
       intervalRef.current = setInterval(() => {
            if(audioRef.current.ended)
            {
                toNextTrack();
            }
            else
            {
                setTrackProgress(audioRef.current.currentTime);
            }
        },200)
    }

    const toNextTrack = () => {
      if(trackIndex < tracks.length-1)
        {
            setTrackIndex(trackIndex+1);
        }
        else
        {
            setTrackIndex(0);
        }
    }

    const toPrevTrack = () => {
        //prev=> current value of trackIndex
        //React does this internally
        setTrackIndex((prev) => prev === 0 ? tracks.length - 1 : prev - 1 );
    }

     const onScrub = (value) => {
        clearInterval(intervalRef.current);
        audioRef.current.currentTime = value;
        setTrackProgress(value);
    }

    const onScrubEnd = () => {
        // If not already playing, start
        if (!isPlaying) {
        setIsPlaying(true);
        }
        startTimer();
    }

     //audioRef.current instanceof HTMLAudioElement
    

    const handleNextTrack = useCallback(() => {
         setTrackIndex((prev) => (prev + 1));
         setTrackProgress(0);
    },[]);

    useEffect(() => {
    // Pause and clean up previous audio
    if (audioRef.current) {
        audioRef.current.pause();
        clearInterval(intervalRef.current);
    }

    // Create new audio
    audioRef.current = new Audio(audioSrc);
    const audio = audioRef.current;

    // Update duration
    const onLoadedMetadata = () => setDuration(audio.duration);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);

    // Auto-play if user already clicked Play
    if (isPlaying) {
        audio.play();
        startTimer();
    }
    

    // Handle track end
    const onEnded = () => handleNextTrack();
    audio.addEventListener('ended', onEnded);

    // Cleanup
    return () => {
        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
        audio.removeEventListener('ended', onEnded);
        clearInterval(intervalRef.current);
    }
}, [trackIndex, isPlaying]);

    
     const currentPercentage = duration
    ? `${(trackProgress / duration) * 100}%`
    : "0%";

    const setIsPlayingFn = (flag) => 
    {
        setIsPlaying(flag);
    }

    return (
        <div className="audio-player">
            <div className='track-info'>
                <img className='artwork' src={image}/>
                <h2 className='title'>{title}</h2>
                <h3 className='artist'>{artist}</h3>
                <AudioControl isPlaying={isPlaying} onPlayPauseClick={setIsPlayingFn} onNextClick={toNextTrack} onPrevClick={toPrevTrack} />
                <input type='range' className="progress" min={0} max={duration} value={trackProgress} 
                onChange={(e)=>onScrub(e.target.value)}  onMouseUp={onScrubEnd}
          onKeyUp={onScrubEnd} style={{background: `linear-gradient(
      to right,
      #fff ${currentPercentage},
      #777 ${currentPercentage}
    )`,}}/>
                {/* In React, if you pass a value prop to an <input>, <textarea>, 
                 or <select>, React treats it as a controlled component.
                 Any form field with a value prop in React must have either onChange 
                 (to be editable) or readOnly/defaultValue to avoid this warning.*/}
               
            </div>
        </div>
    )
}

export default AudioPlayer;