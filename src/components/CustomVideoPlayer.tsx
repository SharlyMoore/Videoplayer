import React, { useRef, useState, useCallback } from 'react';

const CustomVideoPlayer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>('');
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      if (file.type.startsWith('video/')) {
        setVideoFile(file);
        const url = URL.createObjectURL(file);
        setVideoUrl(url);
        setIsPlaying(false);
        setCurrentTime(0);
      } else {
        alert('Пожалуйста, выберите видеофайл');
      }
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const handleTimeUpdate = useCallback(() => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  }, []);

  const handleProgressChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(event.target.value);
    setCurrentTime(newTime);
    
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
  }, []);

  const formatTime = useCallback((timeInSeconds: number): string => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    
    let minutesText = minutes.toString();
    let secondsText = seconds.toString();
  
    if (minutes < 10) minutesText = '0' + minutesText;
    if (seconds < 10) secondsText = '0' + secondsText;
  
    return minutesText + ':' + secondsText;
    }, []);

  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '20px auto', 
      padding: '20px',
      fontFamily: 'inherit'
    }}>
      {/*Заголовок и кнопка*/}
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '25px',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        {/* Заголовок видеоплеера */}
        <h2 style={{ 
          margin: '0',
          color: '#888888ff',
          fontFamily: 'inherit',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          ВИДЕОПЛЕЕР
        </h2>
        
        {/* Кнопка загрузки файла */}
        <label style={{
          padding: '12px 24px',
          borderRadius: '12px',
          backgroundColor: '#f5f5f5',
          color: '#888888ff',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          fontWeight: 'bold',
          fontSize: '14px',
        } as any}>
          📄 ВЫБЕРИТЕ ВИДЕОФАЙЛ
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {/* Контейнер для видео и элементов управления */}
      {videoUrl && (
        <div style={{ 
          border: '20px solid #f5f5f5', 
          borderRadius: '20px', 
          overflow: 'hidden',
        }}>
          {/*Видео*/}
          <video
            ref={videoRef}
            src={videoUrl}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            style={{ 
              width: '100%', 
              display: 'block',
              backgroundColor: '#000'
            }}
          />
          {/* Контейнер для элементов управления */}
          <div style={{ 
            padding: '15px', 
            backgroundColor: '#f5f5f5',
            borderTop: '1px solid #888888ff'
          }}>
            {/*Прогресс-бар*/}
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              style={{
                width: '100%',
                marginBottom: '10px',
                height: '5px',
                borderRadius: '5px',
                outline: 'none',
                cursor: 'pointer',
                accentColor: '#888888ff',
                padding: '0',
                border: 'none',
                background: 'transparent',
              }}
            />
            {/* Контейнер для кнопок и времени */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ 
                width: '100%',
                textAlign: 'right'
              }}>
                <span style={{ 
                  fontSize: '14px', 
                  color: '#888888ff',
                  fontFamily: 'inherit'
                }}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
              {/*Кнопка Play/Pause*/}
              <div style={{ textAlign: 'center' }}>
                <button
                  onClick={togglePlayPause}
                  disabled={!videoFile}
                  className="play-button"
                  style={{
                    padding: '12px',
                    border: 'none',
                    borderRadius: '50%',
                    backgroundColor: '#888888ff',
                    color: 'white',
                    cursor: videoFile ? 'pointer' : 'not-allowed',
                    fontSize: '20px',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                  {isPlaying ? '❚❚' : '▶'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default CustomVideoPlayer;