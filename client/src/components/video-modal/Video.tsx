interface VideoProps {
  videoUrl: string;
  width?: number;
  height?: number;
}

const Video = (props: VideoProps) => {
  return (
    <div className="video">
      <iframe 
        src={props.videoUrl}
        width={props.width}
        height={props.height}
        title="YouTube video player" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerPolicy="strict-origin-when-cross-origin" 
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default Video;
