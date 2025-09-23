interface VideoProps {
  videoUrl: string;
}

const Video = (props: VideoProps) => {
  return (
    <div className="video">
      <iframe 
        src={props.videoUrl}
        width="560" 
        height="315"  
        title="YouTube video player" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" r
        eferrerpolicy="strict-origin-when-cross-origin" 
        allowfullscreen
      ></iframe>
    </div>
  );
};

export default Video;
