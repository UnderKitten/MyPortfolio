const ErrorMessage = ({ message = "Something went wrong." }) => (
  <div className="container state state--error" role="alert">
    <p>{message}</p>
  </div>
);

export default ErrorMessage;
