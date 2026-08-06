

import { Component } from 'react';

interface ErrorMessageProps {
  message: string;
}

class ErrorMessage extends Component<ErrorMessageProps> {
  render() {
    return (
      <div className="error-message">
        <p>{this.props.message}</p>
      </div>
    );
  }
}

export default ErrorMessage;
