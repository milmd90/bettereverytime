import './panel.css';

interface PanelProps {
  panelImage?: string;
  header?: string
  description?: string;
  handleClick: () => void;
}

export default function Panel(props: PanelProps) {
  const header = props.header || "Panel Title";
  const description = props.description || "description";
  const panelImage = props.panelImage || "";
  
  return (
    <div className="panel" onClick={props.handleClick}>
      <div className="panel-content">
        <img src={panelImage}/>
      </div>
      <div className="panel-header">
        <h4>{header}</h4>
      </div>
      <div className="panel-description">
        <p>{description}</p>
      </div>
    </div>
  )
}
