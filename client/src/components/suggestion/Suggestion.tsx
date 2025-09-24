import './suggestion.css';

interface SuggestionProps {
  message: string;
  onClick: () => void;
  onDismiss: () => void;
}

const Suggestion = ({
  message, 
  onClick, 
  onDismiss
}: SuggestionProps) => {

  return (
    <div className="suggestion">
      <div 
        className="suggestion-message" 
        onClick={onClick}
      >{message}</div>
      <button
        className='dismiss-suggestion button'
        onClick={onDismiss}
      >X</button>
    </div>
  );
};

export default Suggestion;
