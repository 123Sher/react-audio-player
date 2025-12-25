import React from "react";
import Play from '../assets/play.svg';
import Pause from '../assets/pause.svg';
import Next from '../assets/next.svg';
import Prev from '../assets/prev.svg';


const AudioControl = ({isPlaying,onPlayPauseClick,onNextClick,onPrevClick}) => {
    return (
        <div className="audio-controls">
            <button className="prev" type='button' onClick={onPrevClick} >
                <img src={Prev} ></img>
            </button>
            {
                isPlaying?
                <button type='button' className="pause" onClick={() => onPlayPauseClick(false)}>
                    <img src={Pause}></img>
                </button>:
                <button type='button' className="play" onClick={() => onPlayPauseClick(true)}>
                    <img src={Play}></img>
                </button>
            }
            <button className="next" type='button' onClick={onNextClick}>
                <img src={Next}></img>
            </button>
        </div>
    )
}

export default AudioControl;